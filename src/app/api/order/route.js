import { NextResponse } from 'next/server';

// ========== RATE LIMITING ==========
const rateLimitStore = new Map();
const WINDOW_MS = 60000; // دقيقة واحدة
const MAX_REQUESTS = 10; // حد أقصى 10 طلبات

function getRateLimit(ip) {
  const now = Date.now();
  if (!rateLimitStore.has(ip)) {
    rateLimitStore.set(ip, []);
  }
  
  // Fliter old entries
  const timestamps = rateLimitStore.get(ip).filter(t => now - t < WINDOW_MS);
  
  if (timestamps.length >= MAX_REQUESTS) {
    return { allowed: false, remaining: 0, resetTime: Math.min(...timestamps) + WINDOW_MS };
  }
  
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return { allowed: true, remaining: MAX_REQUESTS - timestamps.length, resetTime: now + WINDOW_MS };
}

// ========== INPUT SANITIZATION ==========
function sanitize(str) {
  if (!str) return '';
  return str
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// ========== MAIN HANDLER ==========
export async function POST(request) {
  try {
    // ===== WAF: Security Headers Check =====
    const userAgent = request.headers.get('user-agent') || '';
    if (!userAgent || userAgent.length < 10) {
      return NextResponse.json({ error: 'طلب غير مصرح به' }, { status: 403 });
    }

    // ===== RATE LIMITING =====
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() 
      || request.headers.get('x-real-ip') 
      || 'unknown';
    
    const rateLimit = getRateLimit(ip);
    
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'طلبات كثيرة جداً. حاول بعد ' + Math.ceil((rateLimit.resetTime - Date.now()) / 1000) + ' ثانية' },
        { 
          status: 429,
          headers: {
            'Retry-After': Math.ceil((rateLimit.resetTime - Date.now()) / 1000).toString(),
            'X-RateLimit-Limit': MAX_REQUESTS.toString(),
            'X-RateLimit-Remaining': '0',
          }
        }
      );
    }

    // ===== PARSE BODY =====
    const body = await request.json();
    const { name, email, discordId, botName, botType, budget, timeline, requirements, website, timestamp } = body;

    // ===== BOT PROTECTION: Honeypot Check =====
    if (website && website.length > 0) {
      console.warn('🚫 Bot detected via honeypot:', { ip, website });
      return NextResponse.json({ error: 'طلب غير مصرح به' }, { status: 403 });
    }

    // ===== BOT PROTECTION: Time-based Check =====
    // If form was submitted in under 1.5 seconds, it's likely a bot
    const formTimestamp = parseInt(timestamp) || 0;
    const timeDiff = Date.now() - formTimestamp;
    // Allow if form was created between 1.5 seconds and 30 minutes ago
    if (timeDiff < 1500 || timeDiff > 1800000) {
      return NextResponse.json({ error: 'الرجاء الانتظار قليلاً قبل الإرسال' }, { status: 429 });
    }

    // ===== INPUT VALIDATION =====
    if (!name || !email || !discordId || !botName || !requirements) {
      return NextResponse.json(
        { error: 'جميع الحقول المطلوبة يجب أن تمتلئ' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'البريد الإلكتروني غير صحيح' }, { status: 400 });
    }

    // Field length limits
    if (name.length > 100 || email.length > 200 || discordId.length > 50 || 
        botName.length > 100 || requirements.length > 5000) {
      return NextResponse.json({ error: 'بعض الحقول طويلة جداً' }, { status: 400 });
    }

    // ===== SANITIZE INPUTS =====
    const cleanName = sanitize(name);
    const cleanEmail = sanitize(email);
    const cleanDiscord = sanitize(discordId);
    const cleanBotName = sanitize(botName);
    const cleanBotType = sanitize(botType || 'غير محدد');
    const cleanBudget = sanitize(budget || 'غير محدد');
    const cleanTimeline = sanitize(timeline || 'غير محدد');
    const cleanRequirements = sanitize(requirements);

    // ===== SEND TO DISCORD =====
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    let discordSent = false;

    if (webhookUrl) {
      try {
        const embed = {
          title: '🆕 طلب بوت جديد',
          color: 0x5865F2,
          fields: [
            { name: '👤 العميل', value: `**${cleanName}**`, inline: true },
            { name: '📧 البريد', value: cleanEmail, inline: true },
            { name: '💬 ديسكورد', value: cleanDiscord, inline: true },
            { name: '🤖 اسم البوت', value: cleanBotName, inline: true },
            { name: '📂 النوع', value: cleanBotType, inline: true },
            { name: '💰 الميزانية', value: cleanBudget, inline: true },
            { name: '⏰ الموعد', value: cleanTimeline, inline: true },
            { name: '📋 المتطلبات', value: cleanRequirements.length > 1000 
              ? cleanRequirements.substring(0, 1000) + '...' 
              : cleanRequirements },
          ],
          timestamp: new Date().toISOString(),
          footer: { text: `Qubotix • ${ip}` },
        };

        const discordRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'Qubotix Orders',
            avatar_url: 'https://qubotix.netlify.app/favicon.ico',
            embeds: [embed],
          }),
        });

        if (discordRes.ok) {
          discordSent = true;
        } else {
          console.warn('⚠️ Discord:', discordRes.status);
        }
      } catch (discordError) {
        console.warn('⚠️ Discord error:', discordError.message);
      }
    }

    // ===== SEND EMAIL AS BACKUP =====
    try {
      const nodemailer = (await import('nodemailer')).default;
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER || 'mohammedalhajje744@gmail.com',
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: `"Qubotix" <${process.env.GMAIL_USER || 'mohammedalhajje744@gmail.com'}>`,
        to: 'mohammedalhajje744@gmail.com',
        subject: `🆕 طلب بوت جديد من ${cleanName}`,
        html: `
          <div dir="rtl" style="font-family: Arial; padding: 20px;">
            <h1 style="color:#5865F2;">🆕 طلب بوت جديد</h1>
            <table style="width:100%; border-collapse:collapse;">
              <tr><td><strong>الاسم:</strong></td><td>${cleanName}</td></tr>
              <tr><td><strong>البريد:</strong></td><td>${cleanEmail}</td></tr>
              <tr><td><strong>ديسكورد:</strong></td><td>${cleanDiscord}</td></tr>
              <tr><td><strong>البوت:</strong></td><td>${cleanBotName}</td></tr>
              <tr><td><strong>النوع:</strong></td><td>${cleanBotType}</td></tr>
              <tr><td><strong>الميزانية:</strong></td><td>${cleanBudget}</td></tr>
              <tr><td><strong>الموعد:</strong></td><td>${cleanTimeline}</td></tr>
            </table>
            <h3>المتطلبات:</h3>
            <p style="white-space:pre-wrap; background:#f5f5f5; padding:15px; border-radius:8px;">${cleanRequirements}</p>
          </div>
        `,
      });
    } catch (emailError) {
      // Email is optional backup
    }

    return NextResponse.json({
      success: true,
      discordSent,
      message: discordSent 
        ? 'تم إرسال طلبك وسيتم الرد عليك قريباً 🎉'
        : 'تم استلام طلبك ✅',
    });
  } catch (error) {
    console.error('❌ Order API Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ. حاول مرة أخرى.' },
      { status: 500 }
    );
  }
}
