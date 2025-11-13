// ============================================
// RE/MAX BARAH - Configuration File
// ============================================

// ضع هنا رابط Google Apps Script الخاص بك
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwEf8abHPclR1Hm3ykZq3uROxmMAlEGy8VFFYdYqQUudvxGT20AC-G-TNMcu8qn3GT8ww/exec';

// إعدادات النظام
const CONFIG = {
    appName: 'RE/MAX BARAH',
    version: '1.0.0',
    sessionTimeout: 24, // ساعات
    
    // Team Leaders
    teamLeaders: [
        'DR. REHAM',
        'MR. MINA',
        'MR. ADEL',
        'MR. MAHMOUD'
    ],
    
    // إعدادات التقارير
    reports: {
        coldCallsTarget: 40,
        meetingsTarget: 5,
        whatsappMinTarget: 50,
        whatsappMaxTarget: 70
    }
};

// تصدير للاستخدام في الملفات الأخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SCRIPT_URL, CONFIG };
}