import { AccountCard } from '../components/AccountCard.js';
import { api } from '../utils/data.js';

export class CatalogPage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.accounts = [];
    }

    async render() {
        if (!this.container) return;

        this.container.innerHTML = `
            <style>
                .pill-filter { 
                    padding: 8px 16px; 
                    border-radius: 30px; 
                    border: 1px solid rgba(255,255,255,0.08); 
                    background: transparent; 
                    color: var(--text-secondary);
                    cursor: pointer; 
                    transition: all 0.2s ease; 
                    font-weight: 500;
                }
                .pill-filter:hover {
                    background: rgba(255,255,255,0.05);
                    color: var(--text-primary);
                }
                .pill-filter.active { 
                    background: var(--accent-primary); 
                    border-color: var(--accent-secondary); 
                    color: white;
                    transform: scale(0.96); 
                    box-shadow: 0 0 15px rgba(124, 58, 237, 0.4); 
                }
            </style>

            <section class="section">
                <h2 class="text-heading-xl text-gradient" style="margin-bottom: var(--space-xl); text-align: center;">Tất Cả Kho Báu</h2>
                
                <!-- Pill Filters -->
                <div style="display: flex; gap: 12px; justify-content: center; margin-bottom: var(--space-2xl); flex-wrap: wrap;">
                    <button class="pill-filter active" data-filter="all">Tất Cả</button>
                    <button class="pill-filter" data-filter="rank-thach-dau">Thách Đấu</button>
                    <button class="pill-filter" data-filter="rank-huyen-thoai">Huyền Thoại</button>
                    <button class="pill-filter" data-filter="vip">VIP Nhiều Skin</button>
                    <button class="pill-filter" data-filter="gia-re">Giá Rẻ Sinh Viên</button>
                </div>

                <!-- Grid -->
                <div class="grid-4" id="catalog-account-grid">
                    <div style="color: var(--text-muted); text-align: center; grid-column: 1 / -1; padding: 40px;">Đang tải danh sách tài khoản...</div>
                </div>
            </section>
        `;

        this.bindEvents();

        try {
            const data = await api.getAccounts();
            if (data.success) {
                this.accounts = data.accounts;
                this.renderGrid(this.accounts);
            }
        } catch(e) {
            console.error(e);
        }
    }

    renderGrid(accounts) {
        const grid = document.getElementById('catalog-account-grid');
        if (!grid) return;
        
        if (accounts.length === 0) {
            grid.innerHTML = '<div style="color: var(--text-muted); text-align: center; grid-column: 1 / -1; padding: 40px;">Không tìm thấy tài khoản nào phù hợp.</div>';
            return;
        }

        let cardsHTML = '';
        accounts.forEach(acc => {
            cardsHTML += AccountCard.generateHTML(acc);
        });
        grid.innerHTML = cardsHTML;
        AccountCard.attachEvents('catalog-account-grid');
    }

    bindEvents() {
        const filters = this.container.querySelectorAll('.pill-filter');
        filters.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filters.forEach(f => f.classList.remove('active'));
                e.target.classList.add('active');
                
                const filterVal = e.target.getAttribute('data-filter');
                let filtered = this.accounts;

                if (filterVal === 'rank-thach-dau') {
                    filtered = this.accounts.filter(a => a.rank && a.rank.toLowerCase().includes('thách đấu'));
                } else if (filterVal === 'rank-huyen-thoai') {
                    filtered = this.accounts.filter(a => a.rank && a.rank.toLowerCase().includes('huyền thoại'));
                } else if (filterVal === 'vip') {
                    filtered = this.accounts.filter(a => a.skins && parseInt(a.skins) > 80);
                } else if (filterVal === 'gia-re') {
                    filtered = this.accounts.filter(a => a.price && parseInt(a.price.toString().replace(/[^0-9]/g, '')) < 500000);
                }

                // Hiệu ứng giật nhẹ khi lọc
                const grid = document.getElementById('catalog-account-grid');
                if (grid) {
                    grid.style.opacity = '0.5';
                    grid.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.renderGrid(filtered);
                        grid.style.opacity = '1';
                        grid.style.transform = 'scale(1)';
                    }, 150);
                }
            });
        });
    }
}
