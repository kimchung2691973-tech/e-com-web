import { api } from '../utils/data.js';

export class LiveToast {
    constructor() {
        this.render();
        this.toast = document.getElementById('live-fomo-toast');
    }

    render() {
        if (document.getElementById('live-fomo-toast')) return;
        const toastHTML = `
            <div id="live-fomo-toast" class="fomo-toast glass-panel" style="padding: 12px 20px; display: flex; align-items: center; gap: 12px; z-index: var(--z-toast); border-radius: 50px;">
                <div style="width: 8px; height: 8px; background: var(--accent-success); border-radius: 50%; box-shadow: 0 0 10px var(--accent-success); animation: pulse 1.5s infinite;"></div>
                <div id="fomo-toast-text" class="text-caption" style="color: var(--text-primary); font-weight: 500;">
                    Vừa có người mua Acc #FF001
                </div>
            </div>
            <style>
                .fomo-toast { 
                    position: fixed; 
                    bottom: 24px; 
                    left: 24px; 
                    transform: translateY(150px) scale(0.9); 
                    opacity: 0;
                    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease; 
                }
                .fomo-toast.show { 
                    transform: translateY(0) scale(1); 
                    opacity: 1;
                }
                @keyframes pulse {
                    0% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(1.5); }
                    100% { opacity: 1; transform: scale(1); }
                }
            </style>
        `;
        document.body.insertAdjacentHTML('beforeend', toastHTML);
    }

    show(message) {
        const textElement = document.getElementById('fomo-toast-text');
        if (!textElement) return;

        textElement.innerHTML = message;
        this.toast.classList.add('show');

        // Tự động ẩn sau 4 giây
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 4000);
    }

    async startSimulatedEvents() {
        try {
            const res = await api.getRecentPurchases();
            if (res.success && res.purchases && res.purchases.length > 0) {
                const purchases = res.purchases;
                setInterval(() => {
                    if (!this.toast.classList.contains('show')) {
                        const randomPurchase = purchases[Math.floor(Math.random() * purchases.length)];
                        const formattedPrice = Number(randomPurchase.price.toString().replace(/[^0-9]/g, '')).toLocaleString('vi-VN');
                        const msg = `User <b>${randomPurchase.buyerName}</b> vừa chốt <b>${randomPurchase.accountTitle}</b> với giá ${formattedPrice} Lúa!`;
                        this.show(msg);
                    }
                }, 12000); // 12 giây hiện 1 lần
            }
        } catch (e) {
            console.error('LiveToast Error:', e);
        }
    }
}
