import { api } from '../utils/data.js';

export class DetailPage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        const hash = window.location.hash;
        this.accountId = hash.split('/')[2];
        this.account = null;
    }

    async render() {
        if (!this.container) return;

        // Fetch real data
        const data = await api.getAccount(this.accountId);
        if (!data || !data.success || !data.account) {
            this.container.innerHTML = `
                <div style="min-height: 80vh; display: flex; align-items: center; justify-content: center;">
                    <div class="glass-panel" style="padding: 40px; text-align: center;">
                        <h2 class="text-heading-lg" style="color: #ef4444; margin-bottom: 16px;">Không Tìm Thấy Tài Khoản</h2>
                        <p class="text-body text-muted">Tài khoản này không tồn tại hoặc đã bị xóa!</p>
                        <button class="btn btn-primary" style="margin-top: 24px;" onclick="window.location.hash='#/'">Về Trang Chủ</button>
                    </div>
                </div>
            `;
            return;
        }

        this.account = data.account;

        this.container.innerHTML = `
            <style>
                .magnifier-container {
                    position: relative;
                    width: 100%;
                    border-radius: 20px;
                    overflow: hidden;
                    cursor: crosshair;
                }
                .main-image {
                    width: 100%;
                    display: block;
                    border-radius: 20px;
                }
                .magnifier-lens {
                    position: absolute;
                    border: 2px solid rgba(255, 255, 255, 0.8);
                    border-radius: 50%;
                    cursor: none;
                    width: 150px;
                    height: 150px;
                    box-shadow: 0 0 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(124, 58, 237, 0.5);
                    display: none;
                    pointer-events: none;
                    background-repeat: no-repeat;
                }
            </style>

            <div style="padding: 40px 0;">
                <a href="#/catalog" style="display: inline-flex; align-items: center; gap: 8px; margin-bottom: 24px; color: var(--text-muted);">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Quay lại
                </a>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
                    <!-- Cột Trái: Ảnh và Magnifier -->
                    <div>
                        <div style="display: flex; flex-direction: column; gap: 16px;">
                            ${this.account.images && this.account.images.length > 0 ? `
                                <div class="glass-panel" style="aspect-ratio: 16/9; overflow: hidden; border-radius: 16px; position: relative;">
                                    <img id="main-gallery-img" src="http://localhost:5000/uploads/${this.account.images[0]}" style="width: 100%; height: 100%; object-fit: cover; transition: all 0.3s ease;" />
                                </div>
                                <div style="display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px;" id="thumbnail-container">
                                    ${this.account.images.map((img, i) => `
                                        <div class="thumbnail glass-panel ${i===0?'active':''}" data-src="http://localhost:5000/uploads/${img}" style="width: 80px; height: 60px; flex-shrink: 0; cursor: pointer; border-radius: 8px; overflow: hidden; border: 2px solid ${i===0?'var(--accent-primary)':'transparent'};">
                                            <img src="http://localhost:5000/uploads/${img}" style="width: 100%; height: 100%; object-fit: cover;" />
                                        </div>
                                    `).join('')}
                                </div>
                            ` : `
                                <div class="magnifier-container glass-panel" id="mag-container">
                                    <div id="main-image" style="width: 100%; height: 400px; background: linear-gradient(45deg, #1e1e2d, #2a2a40); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: #555;">
                                        Hình Ảnh Game Của Acc #${this.account.code || this.account.id}
                                    </div>
                                    <div class="magnifier-lens" id="mag-lens"></div>
                                </div>
                            `}
                        </div>
                        
                        <div style="display: flex; gap: 12px; margin-top: 16px;">
                            <div style="width: 80px; height: 80px; background: #2a2a40; border-radius: 12px; border: 2px solid var(--accent-secondary); cursor: pointer;"></div>
                            <div style="width: 80px; height: 80px; background: #1e1e2d; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); cursor: pointer;"></div>
                        </div>
                    </div>

                    <!-- Cột Phải: Thông tin Chốt Đơn -->
                    <div class="glass-panel" style="padding: 32px;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                            <h2 class="text-heading-lg text-gradient-peach">${this.account.title}</h2>
                            <span style="background: rgba(52, 211, 153, 0.1); color: var(--accent-success); padding: 6px 12px; border-radius: 8px; font-weight: 600; font-size: 0.875rem;">Còn Hàng</span>
                        </div>
                        
                        <p class="text-caption" style="margin-bottom: 24px;">Mã số: #${this.account.code}</p>

                        <div style="background: rgba(0,0,0,0.3); padding: 20px; border-radius: 16px; margin-bottom: 32px;">
                            <div class="text-heading-xl text-primary" style="margin-bottom: 8px;">${this.account.price.toLocaleString('vi-VN')} Lúa</div>
                            <p class="text-body" style="color: var(--accent-warning);">⚡ Mua tự động - Nhận acc trong 1 giây!</p>
                        </div>

                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 32px;">
                            <div style="background: rgba(255,255,255,0.03); padding: 16px; border-radius: 12px;">
                                <div class="text-caption">Rank</div>
                                <div class="text-heading-md" style="color: white;">${this.account.rank}</div>
                            </div>
                            <div style="background: rgba(255,255,255,0.03); padding: 16px; border-radius: 12px;">
                                <div class="text-caption">Số Skin VIP</div>
                                <div class="text-heading-md" style="color: white;">${this.account.skins} Món</div>
                            </div>
                        </div>

                        <button id="btn-purchase" class="btn btn-cta btn-shimmer text-heading-md" style="width: 100%; padding: 20px 0; border-radius: 16px;">Chốt Đơn Ngay</button>
                    </div>
                </div>
            </div>
        `;

        this.initMagnifier();
        this.bindEvents();
    }

    initMagnifier() {
        // Mô phỏng Magnifier effect
        // Trong thực tế sẽ cần ảnh thật để set backgroundImage cho lens. 
        // Ở đây giả lập bằng cách bắt tọa độ chuột.
        const container = document.getElementById('mag-container');
        const lens = document.getElementById('mag-lens');
        const image = document.getElementById('main-image');

        if (!container || !lens || !image) return;

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            lens.style.display = 'block';
            lens.style.left = (x - 75) + 'px';
            lens.style.top = (y - 75) + 'px';

            // Giả lập zoom effect (Trong thực tế là background-position)
            // lens.style.backgroundImage = `url('...')`;
            // lens.style.backgroundPosition = `-${x * zoom}px -${y * zoom}px`;
            lens.style.background = `radial-gradient(circle at center, transparent 30%, rgba(124,58,237,0.2) 100%), #1e1e2d`;
            lens.innerHTML = `<div style="text-align:center; padding-top: 60px; color: var(--accent-secondary); font-size: 0.7rem;">Zoom: X${x}, Y${y}</div>`;
        });

        container.addEventListener('mouseleave', () => {
            lens.style.display = 'none';
        });
    }

    bindEvents() {
        const thumbnails = this.container.querySelectorAll('.thumbnail');
        const mainImg = document.getElementById('main-gallery-img');
        if (thumbnails.length > 0 && mainImg) {
            thumbnails.forEach(thumb => {
                thumb.addEventListener('click', () => {
                    thumbnails.forEach(t => t.style.borderColor = 'transparent');
                    thumb.style.borderColor = 'var(--accent-primary)';
                    mainImg.style.opacity = '0.5';
                    setTimeout(() => {
                        mainImg.src = thumb.getAttribute('data-src');
                        mainImg.style.opacity = '1';
                    }, 150);
                });
            });
        }

        const btnPurchase = document.getElementById('btn-purchase');
        if (btnPurchase) {
            btnPurchase.addEventListener('click', async () => {
                const confirmed = confirm(`Bạn có chắc muốn chốt đơn Acc #${this.account.code} với giá ${Number(this.account.price).toLocaleString('vi-VN')} Lúa không?`);
                if (confirmed) {
                    // Gọi API thực tế
                    btnPurchase.innerHTML = 'Đang giao dịch...';
                    btnPurchase.disabled = true;
                    
                    try {
                        const token = localStorage.getItem('ff_token');
                        const data = await api.purchaseAccount({ accountId: this.account.id }, token);
                        if (data.success) {
                            alert('Lụm acc thành công! Tiền đã trừ, Acc đã thuộc về bạn.');
                            window.location.hash = '#/';
                        } else {
                            alert(`Lỗi: ${data.message}`);
                            btnPurchase.innerHTML = 'Chốt Đơn Ngay';
                            btnPurchase.disabled = false;
                        }
                    } catch (e) {
                        alert('Lỗi kết nối Server!');
                        btnPurchase.innerHTML = 'Chốt Đơn Ngay';
                        btnPurchase.disabled = false;
                    }
                }
            });
        }
    }
}
