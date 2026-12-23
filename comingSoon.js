document.addEventListener('click', function(e) {
    const target = e.target.closest('.coming-soon');
    if (target) {
        e.preventDefault();
        e.stopPropagation();
        
        const isFa = document.documentElement.dir === "rtl";
        const msg = isFa ? SITE_CONFIG.comingSoon.fa : SITE_CONFIG.comingSoon.en;
        
        showToast(msg);
    }
});

function showToast(msg) {
    const old = document.getElementById('coming-toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.id = 'coming-toast';
    toast.style.cssText = `
        position: fixed; top: 25px; right: 25px; background: #f13f54; color: #120c0c;
        padding: 14px 24px; border-radius: 12px; z-index: 10000000; font-weight: 700;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}
