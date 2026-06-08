import { api } from '../utils/data.js';

export class PinModal {
    constructor() {
        this.isOpen = false;
        this.currentAccountId = null;
        this.onSuccessCallback = null;
        this.render();
        this.bindEvents();
    }

    render() {
        if (document.getElementById('pin-modal-overlay')) return;
        const modalHTML = `
            <div id="pin-modal-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: var(--bg-overlay); z-index: var(--z-modal); opacity: 0; pointer-events: none; transition: opacity var(--duration-fast) var(--ease-smooth); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center;">
                <div id="pin-card" class="glass-panel" style="width: 380px; border-radius: 24px; padding: 32px; transform: scale(0.95) translateY(20px); opacity: 0; transition: all var(--duration-fast) var(--ease-bounce); position: relative; text-align: center;">
                    
                    <button id="close-pin" style="position: absolute; top: 20px; right: 20px; color: var(--text-muted); padding: 4px;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>

                    <div style="margin-bottom: 24px;">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" stroke-width="2" style="margin: 0 auto; display: block; margin-bottom: 16px;">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                        <h2 class="text-heading-md text-gradient" style="margin-bottom: 8px;">Xác Thực Bảo Mật</h2>
                        <p class="text-caption">Nhập mã PIN 6 số để "Soi Pass" tài khoản</p>
                    </div>

                    <div style="display: flex; gap: 8px; justify-content: center; margin-bottom: 24px;">
                        <!-- Custom PIN Input Boxes for visual appeal -->
                        <input type="password" id="pin-input" class="glass-input text-heading-lg" style="letter-spacing: 12px; text-align: center; width: 100%; height: 60px;" maxlength="6" placeholder="******">
                    </div>

                    <button class="btn btn-cta btn-shimmer" id="btn-submit-pin" style="width: 100%; padding: 14px;">Mở Khóa Soi Pass</button>
                    <p id="pin-error" class="text-caption" style="color: var(--accent-cta); margin-top: 12px; height: 16px; opacity: 0;"></p>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.overlay = document.getElementById('pin-modal-overlay');
        this.card = document.getElementById('pin-card');
        this.pinInput = document.getElementById('pin-input');
        this.errorMsg = document.getElementById('pin-error');
    }

    open(accountId, callback) {
        this.currentAccountId = accountId;
        this.onSuccessCallback = callback;
        this.pinInput.value = '';
        this.errorMsg.style.opacity = '0';
        
        this.isOpen = true;
        this.overlay.style.opacity = '1';
        this.overlay.style.pointerEvents = 'auto';
        this.card.style.opacity = '1';
        this.card.style.transform = 'scale(1) translateY(0)';
        
        setTimeout(() => this.pinInput.focus(), 100);
    }

    close() {
        this.isOpen = false;
        this.overlay.style.opacity = '0';
        this.overlay.style.pointerEvents = 'none';
        this.card.style.opacity = '0';
        this.card.style.transform = 'scale(0.95) translateY(20px)';
    }

    showError(msg) {
        this.errorMsg.innerText = msg;
        this.errorMsg.style.opacity = '1';
        // Lắc nhẹ modal
        this.card.style.transform = 'translateX(-10px)';
        setTimeout(() => this.card.style.transform = 'translateX(10px)', 100);
        setTimeout(() => this.card.style.transform = 'scale(1) translateY(0)', 200);
    }

    bindEvents() {
        document.getElementById('close-pin').addEventListener('click', () => this.close());
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        const btnSubmit = document.getElementById('btn-submit-pin');
        btnSubmit.addEventListener('click', async () => {
            const pin = this.pinInput.value;
            if (pin.length !== 6) {
                this.showError('PIN phải đủ 6 số!');
                return;
            }

            // Gọi API
            btnSubmit.innerText = 'Đang xác thực...';
            try {
                const token = localStorage.getItem('ff_token');
                const data = await api.revealPass({ accountId: this.currentAccountId, pin }, token);
                
                if (data.success) {
                    this.close();
                    if (this.onSuccessCallback) {
                        this.onSuccessCallback(data.account_pass);
                    }
                } else {
                    this.showError(data.message);
                }
            } catch (error) {
                this.showError('Lỗi kết nối máy chủ!');
            } finally {
                btnSubmit.innerText = 'Mở Khóa Soi Pass';
            }
        });
    }
}

// Hàm Helper Copy Clipboard
export function copyToClipboard(text, buttonElement) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = buttonElement.innerText;
        buttonElement.innerText = 'Đã Copy!';
        buttonElement.style.background = 'var(--accent-success)';
        setTimeout(() => {
            buttonElement.innerText = originalText;
            buttonElement.style.background = '';
        }, 2000);
    });
}
