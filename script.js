/**
 * دالة تسجيل الدخول المطورة - شبكة مدين الذكية
 */
function login() {
    // جلب العناصر من الصفحة
    const cardInput = document.getElementById("cardNumber");
    const speedInput = document.getElementById("speed");
    const durationInput = document.getElementById("duration"); // الخيار الجديد
    const errorDisplay = document.getElementById("error");
    const loginBtn = document.querySelector("button");

    const card = cardInput.value.trim();
    const speed = speedInput.value;
    const duration = durationInput ? durationInput.value : "غير محدد";

    // إعادة ضبط الحالة البصرية
    resetStatus(cardInput, speedInput, errorDisplay);

    // 1. التحقق من رقم الكرت
    if (card === "") {
        showError("⚠️ يرجى كتابة رقم الكرت");
        shakeElement(cardInput);
        return;
    }

    // 2. التحقق من صحة الكرت (تجريبي: 000000 أو 123456)
    const validCards = ["000000", "123456", "111222"];
    if (!validCards.includes(card)) {
        showError("❌ رقم الكرت غير صحيح أو منتهي الصلاحية");
        shakeElement(cardInput);
        return;
    }

    // 3. التحقق من السرعة
    if (!speed) {
        showError("🚀 من فضلك اختر سرعة الإنترنت");
        shakeElement(speedInput);
        return;
    }

    // --- النجاح: تنفيذ عملية الدخول ---

    // تحويل الزر إلى حالة التحميل الاحترافية
    loginBtn.disabled = true;
    loginBtn.style.cursor = "not-allowed";
    loginBtn.innerHTML = `
        <span style="display: flex; align-items: center; justify-content: center; gap: 10px;">
            <i class="fas fa-circle-notch fa-spin"></i> جارِ جلب البيانات...
        </span>
    `;

    // تخزين البيانات بشكل منظم في LocalStorage
    const userData = {
        card: card,
        speed: speed,
        duration: duration,
        loginTime: new Date().toLocaleTimeString('ar-YE'),
        expiryDate: calculateExpiry(duration) // دالة لحساب وقت الانتهاء
    };

    localStorage.setItem("activeUser", JSON.stringify(userData));
    // للتوافق مع الأكواد القديمة
    localStorage.setItem("card", card);
    localStorage.setItem("speed", speed);

    // انتقال ناعم بعد تأخير بسيط لإعطاء شعور بالنظام
    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1500);
}

/**
 * دالة حساب وقت انتهاء افتراضي بناءً على الاختيار
 */
function calculateExpiry(duration) {
    let date = new Date();
    if (duration === "2h") date.setHours(date.getHours() + 2);
    else if (duration === "24h") date.setDate(date.getDate() + 1);
    else if (duration === "week") date.setDate(date.getDate() + 7);
    return date.toLocaleString('ar-YE');
}

/**
 * إظهار رسالة الخطأ بتأثير الانزلاق
 */
function showError(message) {
    const error = document.getElementById("error");
    error.style.display = "block";
    error.innerText = message;
    error.animate([
        { opacity: 0, transform: 'translateY(-10px)' },
        { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 300, fill: 'forwards' });
}

/**
 * إعادة ضبط مظهر العناصر
 */
function resetStatus(input, select, error) {
    error.innerText = "";
    input.style.borderColor = "rgba(255, 255, 255, 0.2)";
    if(select) select.style.borderColor = "rgba(255, 255, 255, 0.2)";
}

/**
 * تأثير الاهتزاز عند الخطأ
 */
function shakeElement(element) {
    element.focus();
    element.style.borderColor = "#ff7675";
    element.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' },
        { transform: 'translateX(0)' }
    ], { duration: 250, iterations: 2 });
}
