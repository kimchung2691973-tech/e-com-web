export class AccountCard {
    static generateHTML(account) {
        // Tạo gradient xịn xò làm placeholder thay vì để trống
        const stringId = String(account.id || '');
        const hue1 = (parseInt(stringId.replace('acc-','')) * 137 || Math.random() * 360) % 360;
        const hue2 = (hue1 + 40) % 360;
        const placeholderBg = `linear-gradient(135deg, hsl(${hue1}, 80%, 30%), hsl(${hue2}, 80%, 20%))`;

        return `
            <div class="acc-card glass-panel" data-id="${account.id}">
                <!-- Vòng hào quang mờ phát sáng khi hover -->
                <div class="acc-card-glow"></div>
                
                <div class="acc-card-image" style="${account.images && account.images.length > 0 ? `background: url('http://localhost:5000/uploads/${account.images[0]}') center/cover no-repeat;` : `background: ${placeholderBg}; display: flex; align-items: center; justify-content: center;`}">
                    ${!(account.images && account.images.length > 0) ? `<span style="opacity: 0.5; color: white;">Hình Ảnh Game Của Acc #${account.code || account.id}</span>` : ''}
                    <div class="acc-card-image-overlay"></div>
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: rgba(255,255,255,0.9); font-weight: bold; font-size: 1.2rem; text-shadow: 0 2px 10px rgba(0,0,0,0.5); z-index: 2; width: 100%; text-align: center;">
                        🎮 Giao Diện Trận Chiến
                    </div>
                    <div class="acc-card-badge ${account.status === 'available' ? 'badge-available' : 'badge-sold'}">
                        ${account.status === 'available' ? '✨ Mới Lên Kệ' : '🔒 Đã Bán'}
                    </div>
                </div>
                
                <div class="acc-card-content">
                    <h4 class="acc-card-title">${account.title}</h4>
                    <p class="acc-card-code">Mã số: #${account.code || account.id}</p>
                    
                    <div class="acc-card-stats">
                        <span class="acc-stat-badge">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            Rank ${account.rank || 'Random'}
                        </span>
                        <span class="acc-stat-badge">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                            ${account.skins || '?'} Skins VIP
                        </span>
                    </div>

                    <div class="acc-card-price-container">
                        <div class="acc-card-price">
                            ${Number(account.price).toLocaleString('vi-VN')} <span style="font-size: 0.9rem; font-weight: normal; opacity: 0.8;">Lúa</span>
                        </div>
                    </div>
                </div>

                <div class="acc-card-footer">
                    <button class="btn btn-premium btn-soi-ngay">
                        <span>Chốt Đơn Ngay</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </button>
                </div>

                <style>
                    .acc-card { 
                        background: rgba(15, 15, 20, 0.6); 
                        border: 1px solid rgba(255, 255, 255, 0.08); 
                        border-radius: 24px; 
                        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
                        overflow: hidden; 
                        cursor: pointer; 
                        position: relative;
                        display: flex;
                        flex-direction: column;
                        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
                    }
                    .acc-card-glow {
                        position: absolute;
                        top: 0; left: 0; width: 100%; height: 100%;
                        background: radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.15), transparent 70%);
                        opacity: 0;
                        transition: opacity 0.4s ease;
                        pointer-events: none;
                        z-index: 0;
                    }
                    .acc-card:hover { 
                        transform: translateY(-10px) scale(1.02); 
                        border-color: rgba(167, 139, 250, 0.4); 
                        box-shadow: 0 20px 40px rgba(124, 58, 237, 0.2); 
                    }
                    .acc-card:hover .acc-card-glow { opacity: 1; }
                    .acc-card-image {
                        height: 180px;
                        position: relative;
                        overflow: hidden;
                        z-index: 1;
                        transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
                    }
                    .acc-card-image-overlay {
                        position: absolute;
                        top: 0; left: 0; width: 100%; height: 100%;
                        background: linear-gradient(to bottom, transparent 40%, rgba(15, 15, 20, 1) 100%);
                        z-index: 1;
                    }
                    .acc-card:hover .acc-card-image {
                        transform: scale(1.05);
                    }
                    .acc-card-badge {
                        position: absolute;
                        top: 16px;
                        right: 16px;
                        padding: 6px 12px;
                        border-radius: 20px;
                        font-size: 0.75rem;
                        font-weight: 700;
                        letter-spacing: 0.5px;
                        z-index: 3;
                        backdrop-filter: blur(8px);
                        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
                    }
                    .badge-available { background: rgba(16, 185, 129, 0.15); color: #34D399; border: 1px solid rgba(52, 211, 153, 0.4); }
                    .badge-sold { background: rgba(244, 63, 94, 0.15); color: #FB7185; border: 1px solid rgba(244, 63, 94, 0.4); }
                    .acc-card-content {
                        padding: 0 24px 24px 24px;
                        flex-grow: 1;
                        z-index: 2;
                        position: relative;
                    }
                    .acc-card-title {
                        font-size: 1.25rem;
                        font-weight: 800;
                        color: #ffffff;
                        margin-bottom: 4px;
                        background: linear-gradient(90deg, #ffffff, #A78BFA);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        line-height: 1.4;
                    }
                    .acc-card-code { font-size: 0.85rem; color: rgba(255,255,255,0.4); margin-bottom: 16px; font-family: monospace; }
                    .acc-card-stats { display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
                    .acc-stat-badge {
                        background: rgba(255,255,255,0.03);
                        border: 1px solid rgba(255,255,255,0.06);
                        padding: 6px 10px;
                        border-radius: 10px;
                        font-size: 0.75rem;
                        color: #E2E8F0;
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        transition: background 0.3s ease;
                    }
                    .acc-card:hover .acc-stat-badge {
                        background: rgba(124, 58, 237, 0.1);
                        border-color: rgba(124, 58, 237, 0.2);
                        color: #C4B5FD;
                    }
                    .acc-card-price-container { height: 40px; display: flex; align-items: center; }
                    .acc-card-price {
                        font-size: 1.75rem;
                        font-weight: 900;
                        color: #F43F5E;
                        text-shadow: 0 0 20px rgba(244, 63, 94, 0.4);
                        transition: opacity 0.3s ease, transform 0.3s ease;
                    }
                    .acc-card-footer {
                        position: absolute;
                        bottom: 0; left: 0; width: 100%;
                        padding: 0 20px 20px 20px;
                        overflow: hidden;
                        z-index: 3;
                    }
                    .btn-premium {
                        background: linear-gradient(135deg, #7C3AED 0%, #F43F5E 100%);
                        border: none; color: white; font-weight: bold; border-radius: 14px;
                        display: flex; align-items: center; justify-content: center; gap: 8px;
                        box-shadow: 0 8px 20px rgba(244, 63, 94, 0.3);
                        cursor: pointer;
                    }
                    .btn-soi-ngay { 
                        transform: translateY(150%); 
                        transition: transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
                        width: 100%; padding: 14px;
                    }
                    .acc-card:hover .btn-soi-ngay { transform: translateY(0); }
                    .acc-card:hover .acc-card-price { opacity: 0; transform: translateY(-10px); }
                    
                    @media (max-width: 768px) {
                        .acc-card-footer {
                            position: relative;
                            padding: 0 20px 20px 20px;
                            margin-top: -10px;
                        }
                        .btn-soi-ngay {
                            transform: translateY(0);
                        }
                        .acc-card:hover .acc-card-price { 
                            opacity: 1; 
                            transform: translateY(0); 
                        }
                    }
                </style>
            </div>
        `;
    }

    static attachEvents(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.addEventListener('click', (e) => {
            const card = e.target.closest('.acc-card');
            if (card) {
                const id = card.getAttribute('data-id');
                console.log(`Chuyển đến trang chi tiết acc ID: ${id}`);
                // TODO: Routing to detail page
                alert(`Routing to detail: ${id}`);
            }
        });
    }
}
