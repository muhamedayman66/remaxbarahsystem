// ============================================
// RE/MAX BARAH - Authentication Helper
// ============================================

class AuthManager {
    constructor() {
        this.storageKey = 'remaxUser';
    }

    // حفظ بيانات المستخدم
    saveUser(userData, rememberMe = false) {
        const data = {
            ...userData,
            loginTime: new Date().toISOString()
        };

        if (rememberMe) {
            localStorage.setItem(this.storageKey, JSON.stringify(data));
        } else {
            sessionStorage.setItem(this.storageKey, JSON.stringify(data));
        }
    }

    // جلب بيانات المستخدم
    getUser() {
        const data = localStorage.getItem(this.storageKey) || 
                     sessionStorage.getItem(this.storageKey);
        
        if (!data) return null;
        
        try {
            const userData = JSON.parse(data);
            
            // التحقق من انتهاء الجلسة
            if (this.isSessionExpired(userData.loginTime)) {
                this.logout();
                return null;
            }
            
            return userData;
        } catch (error) {
            console.error('Error parsing user data:', error);
            return null;
        }
    }

    // التحقق من انتهاء الجلسة
    isSessionExpired(loginTime) {
        const now = new Date();
        const login = new Date(loginTime);
        const hoursDiff = (now - login) / (1000 * 60 * 60);
        
        return hoursDiff > (CONFIG.sessionTimeout || 24);
    }

    // التحقق من تسجيل الدخول
    isLoggedIn() {
        return this.getUser() !== null;
    }

    // تسجيل الخروج
    logout() {
        localStorage.removeItem(this.storageKey);
        sessionStorage.removeItem(this.storageKey);
    }

    // التحقق من الصلاحيات
    hasRole(role) {
        const user = this.getUser();
        if (!user) return false;
        
        if (Array.isArray(role)) {
            return role.includes(user.role);
        }
        
        return user.role === role;
    }

    // حماية الصفحة (تحويل للـ login إذا لم يكن مسجل)
    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }

    // حماية صفحة Admin
    requireAdmin() {
        if (!this.requireAuth()) return false;
        
        if (!this.hasRole('Admin')) {
            alert('⚠️ ليس لديك صلاحيات الوصول لهذه الصفحة');
            window.location.href = 'index.html';
            return false;
        }
        
        return true;
    }

    // حماية صفحة Team Leader
    requireTeamLeader() {
        if (!this.requireAuth()) return false;
        
        if (!this.hasRole(['Admin', 'Team Leader'])) {
            alert('⚠️ هذه الصفحة للـ Team Leaders فقط');
            window.location.href = 'index.html';
            return false;
        }
        
        return true;
    }
}

// إنشاء instance عام
const Auth = new AuthManager();

// دوال الإشعارات
function showNotification(message, type = 'success') {
    // إزالة الإشعارات القديمة
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        warning: 'bg-yellow-500',
        info: 'bg-blue-500'
    };
    
    notification.className = `notification ${colors[type]} text-white fixed top-5 left-1/2 transform -translate-x-1/2 z-[9999] px-9 py-5 rounded-2xl font-bold shadow-2xl`;
    notification.style.animation = 'slideDown 0.4s ease-out';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function showLoading(show = true) {
    let overlay = document.getElementById('loadingOverlay');
    
    if (!overlay && show) {
        overlay = document.createElement('div');
        overlay.id = 'loadingOverlay';
        overlay.className = 'fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm';
        overlay.innerHTML = `
            <div class="bg-white rounded-3xl p-10 text-center shadow-2xl">
                <div class="spinner mx-auto mb-6"></div>
                <p class="text-xl font-black text-gray-800">جاري المعالجة...</p>
                <p class="text-sm text-gray-500 mt-2">الرجاء الانتظار</p>
            </div>
        `;
        document.body.appendChild(overlay);
    }
    
    if (overlay) {
        overlay.classList.toggle('hidden', !show);
    }
}

// التحقق من صحة البريد الإلكتروني 
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}