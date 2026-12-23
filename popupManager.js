window.addEventListener('load', () => {
    // گوش دادن به اتمام انیمیشن لودینگ اصلی سایت
    setTimeout(() => {
        const overlay = document.getElementById("introOverlay");
        if (!overlay || overlay.style.display === 'none' || overlay.style.opacity === '0') {
            if (SITE_CONFIG.announcement.show) {
                renderAnnouncement();
            }
        } else {
            // اگر هنوز لودینگ هست، کمی صبر کن و دوباره چک کن
            setTimeout(renderAnnouncement, 3000); 
        }
    }, 3800); // زمان تقریبی پایان انیمیشن لودینگ تو
});

function renderAnnouncement() {
    if (document.getElementById('custom-announcement')) return;

    // بررسی متن پیام؛ اگر نبود، از fallbackMessage یا عبارت پیش‌فرض استفاده می‌شود
    const message = (SITE_CONFIG.announcement && SITE_CONFIG.announcement.message) 
        ? SITE_CONFIG.announcement.message 
        : (SITE_CONFIG.announcement.fallbackMessage || "یافت نشد");

    const div = document.createElement('div');
    div.id = 'custom-announcement';
    div.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.85); display: flex; align-items: center;
        justify-content: center; z-index: 999999; backdrop-filter: blur(8px);
    `;

    div.innerHTML = `
        <div style="background: #111; padding: 40px; border-radius: 16px; text-align: center; max-width: 450px; border: 1px solid #333; color: #fff;">
            <h2 style="color: #ffcc00; margin-bottom: 20px;">${SITE_CONFIG.announcement.title || ''}</h2>
            <p style="line-height: 1.8; margin-bottom: 25px;">${message}</p>
            <button id="close-ann-btn" style="background: #ed2a41; color: #000; border: none; padding: 12px 30px; border-radius: 8px; font-weight: bold; cursor: pointer; width: 100%;">
                ${SITE_CONFIG.announcement.buttonText || 'بستن'}
            </button>
        </div>
    `;
    document.body.appendChild(div);

    document.getElementById('close-ann-btn').onclick = () => div.remove();
}
