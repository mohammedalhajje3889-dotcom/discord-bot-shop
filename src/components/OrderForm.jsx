"use client";

import React, { useState } from 'react';

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    discordId: '',
    botName: '',
    botType: 'custom',
    requirements: '',
    budget: '',
    timeline: '',
    website: '', // Honeypot - hidden from users
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, timestamp: Date.now() }), // Timestamp for bot detection
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'حدث خطأ');

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFormData({
          name: '', email: '', discordId: '', botName: '',
          botType: 'custom', requirements: '', budget: '', timeline: '',
          website: ''
        });
      }, 5000);
    } catch (err) {
      setErrorMsg(err.message);
    }
    setIsSubmitting(false);
  };

  if (success) {
    return (
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 text-center border border-white/10 max-w-lg mx-auto">
        <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">تم إرسال طلبك! 🎉</h3>
        <p className="text-white/60">تم إشهار صاحب المتجر، سنتواصل معك قريباً</p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-6 text-purple-400 hover:text-purple-300 transition"
        >
          إرسال طلب آخر
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 max-w-xl mx-auto">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🤖</div>
        <h2 className="text-3xl font-bold text-white mb-2">اطلب بوت ديسكورد</h2>
        <p className="text-white/50">املأ النموذج وسأقوم ببرمجة البوت الذي تحتاجه</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">الاسم *</label>
            <input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">البريد *</label>
            <input type="email" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">معرف ديسكورد *</label>
          <input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            placeholder="Username#1234" value={formData.discordId}
            onChange={e => setFormData({...formData, discordId: e.target.value})} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">اسم البوت *</label>
            <input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              value={formData.botName} onChange={e => setFormData({...formData, botName: e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">نوع البوت</label>
            <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              value={formData.botType} onChange={e => setFormData({...formData, botType: e.target.value})}>
              <option value="custom">مخصص</option>
              <option value="music">موسيقى</option>
              <option value="moderation">إدارة/حماية</option>
              <option value="gaming">ألعاب/اقتصاد</option>
              <option value="utility">أدوات عامة</option>
              <option value="other">أخرى</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">الميزانية</label>
            <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})}>
              <option value="">اختر</option>
              <option value="10-30">$10 - $30</option>
              <option value="30-50">$30 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-150">$100 - $150</option>
              <option value="150-200">$150 - $200</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">الموعد</label>
            <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              value={formData.timeline} onChange={e => setFormData({...formData, timeline: e.target.value})}>
              <option value="">اختر</option>
              <option value="asap">في أقرب وقت</option>
              <option value="1-week">خلال أسبوع</option>
              <option value="2-weeks">خلال أسبوعين</option>
              <option value="1-month">خلال شهر</option>
              <option value="flexible">مرن</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">المتطلبات بالتفصيل *</label>
          <textarea className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition resize-none min-h-[150px]"
            rows="8" value={formData.requirements}
            onChange={e => setFormData({...formData, requirements: e.target.value})}
            placeholder="صف الميزات والأوامر والتفاصيل التي تريدها في البوت..." required />
        </div>

        {/* Honeypot - hidden from real users, catches bots */}
        <div className="absolute opacity-0 pointer-events-none" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
          <label htmlFor="website">لا تملأ هذا الحقل</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={e => setFormData({ ...formData, website: e.target.value })}
          />
        </div>

        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-300 px-4 py-3 rounded-2xl text-sm">
            {errorMsg}
          </div>
        )}

        <button type="submit" disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-indigo-700 transition shadow-lg shadow-purple-500/20 disabled:opacity-50">
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              جاري الإرسال...
            </span>
          ) : '🚀 إرسال الطلب'}
        </button>
      </form>
    </div>
  );
}
