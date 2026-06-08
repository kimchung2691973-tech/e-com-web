export class Sidebar {
    constructor() {
        this.isOpen = false;
        this.searchPlaceholders = [
            "Tìm acc rank thách đấu...",
            "Tìm acc full súng VIP...",
            "Tìm acc giá rẻ...",
            "Săn siêu phẩm Free Fire..."
        ];
        this.currentPlaceholderIndex = 0;
        this.render();
        this.initPlaceholderAnimation();
        this.bindEvents();
    }

    render() {
        const sidebarHTML = `
            <div id="sidebar-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: transparent; z-index: 98; pointer-events: none;"></div>
            <aside id="sidebar-drawer" class="glass-panel" style="position: fixed; width: 320px; max-width: calc(100vw - 32px); max-height: calc(100vh - 100px); overflow-y: auto; z-index: 99; transform-origin: top left; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease; padding: var(--space-md); border-radius: 24px; opacity: 0; transform: translateY(-30px) scale(0.95); pointer-events: none; border: 1px solid rgba(255,255,255,0.08); background: rgba(15, 15, 20, 0.6); backdrop-filter: blur(20px); box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
                
                <!-- Search Bar inside Mobile Menu -->
                <div class="pill-search mobile-search" style="background: rgba(255,255,255,0.05); padding: 4px 12px; border-radius: 30px; display: flex; align-items: center; width: 100%; margin-bottom: var(--space-md); border: 1px solid rgba(255,255,255,0.08); transition: all 0.3s ease;">
                    <button class="btn btn-ghost" style="padding: 8px; border-radius: 50%;">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </button>
                    <input type="text" id="mobile-search-input" placeholder="${this.searchPlaceholders[0]}" style="background: transparent; border: none; color: white; width: 100%; outline: none; font-size: 0.9rem;" class="text-body">
                </div>

                <nav style="display: flex; flex-direction: row; flex-wrap: wrap; gap: 6px; justify-content: flex-start; margin-bottom: var(--space-md);">
                    <a href="#/" class="sidebar-link active">Trang Chủ</a>
                    <a href="#/catalog" class="sidebar-link">Tất Cả Acc</a>
                    <a href="#/deposit" class="sidebar-link">Nạp Lúa</a>
                    <a href="#/profile?tab=history" class="sidebar-link">Lịch Sử Mua Hàng</a>
                    <a href="#/admin" id="sidebar-admin-link" class="sidebar-link" style="display: none; color: var(--accent-cta); border-color: var(--accent-cta);">⚙️ CMS Admin</a>
                </nav>

                <div style="margin-top: var(--space-md);">
                    <div style="background: rgba(124, 58, 237, 0.1); padding: 12px; border-radius: 16px; border: 1px solid rgba(124, 58, 237, 0.2); display: flex; justify-content: space-between; align-items: center;">
                        <p class="text-caption text-accent" style="margin: 0;">Cần Hỗ Trợ?</p>
                        <button class="btn btn-ghost" style="padding: 6px 12px; font-size: 0.85rem;">Liên Hệ Admin</button>
                    </div>
                </div>
            </aside>
            <style>
                .sidebar-link {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 6px 12px;
                    border-radius: 20px;
                    color: var(--text-secondary);
                    font-weight: 500;
                    font-size: 0.85rem;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.05);
                    transition: all var(--duration-fast) var(--ease-smooth);
                    white-space: nowrap;
                    flex: 1 1 auto;
                }
                .sidebar-link:hover, .sidebar-link.active {
                    background: rgba(255,255,255,0.05);
                    color: var(--text-primary);
                }
                .sidebar-link.active {
                    color: var(--accent-secondary);
                    background: rgba(167, 139, 250, 0.1);
                }
                #mobile-search-input::placeholder {
                    color: rgba(255, 255, 255, 0.5);
                }
            </style>
        `;
        document.body.insertAdjacentHTML('beforeend', sidebarHTML);
        this.overlay = document.getElementById('sidebar-overlay');
        this.drawer = document.getElementById('sidebar-drawer');
        
        this.updateAdminLink();
        window.addEventListener('userStateChange', () => this.updateAdminLink());
    }

    updateAdminLink() {
        const adminLink = document.getElementById('sidebar-admin-link');
        if (!adminLink) return;
        const userStr = localStorage.getItem('ff_user');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.role === 'admin') {
                adminLink.style.display = 'inline-flex';
                return;
            }
        }
        adminLink.style.display = 'none';
    }

    initPlaceholderAnimation() {
        const input = document.getElementById('mobile-search-input');
        if (!input) return;

        setInterval(() => {
            this.currentPlaceholderIndex = (this.currentPlaceholderIndex + 1) % this.searchPlaceholders.length;
            const targetText = this.searchPlaceholders[this.currentPlaceholderIndex];
            
            input.style.opacity = 0;
            setTimeout(() => {
                input.placeholder = targetText;
                input.style.opacity = 1;
            }, 300);
        }, 4000);
    }

    open() {
        this.isOpen = true;
        this.overlay.style.pointerEvents = 'auto';
        
        // Cập nhật vị trí sidebar nằm ngay dưới nút 3 gạch
        const menuToggle = document.getElementById('menu-toggle');
        if (menuToggle) {
            const rect = menuToggle.getBoundingClientRect();
            this.drawer.style.top = (rect.bottom + 16) + 'px';
            this.drawer.style.left = rect.left + 'px';
        }

        this.drawer.style.opacity = '1';
        this.drawer.style.transform = 'translateY(0) scale(1)';
        this.drawer.style.pointerEvents = 'auto';
    }

    close() {
        this.isOpen = false;
        this.overlay.style.pointerEvents = 'none';
        this.drawer.style.opacity = '0';
        this.drawer.style.transform = 'translateY(-60px) scale(0.95)';
        this.drawer.style.pointerEvents = 'none';
    }

    bindEvents() {
        document.addEventListener('toggleSidebar', () => {
            if (this.isOpen) this.close();
            else this.open();
        });

        this.overlay.addEventListener('click', () => this.close());

        const searchContainer = this.drawer.querySelector('.pill-search');
        const searchInput = document.getElementById('mobile-search-input');
        
        if (searchContainer && searchInput) {
            searchInput.addEventListener('focus', () => {
                searchContainer.style.borderColor = 'var(--accent-secondary)';
                searchContainer.style.background = 'rgba(255,255,255,0.08)';
            });
            searchInput.addEventListener('blur', () => {
                searchContainer.style.borderColor = 'rgba(255,255,255,0.08)';
                searchContainer.style.background = 'rgba(255,255,255,0.05)';
            });
        }

        const links = this.drawer.querySelectorAll('.sidebar-link');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                links.forEach(l => l.classList.remove('active'));
                e.target.closest('.sidebar-link').classList.add('active');
                this.close();
            });
        });

        window.addEventListener('hashchange', () => {
            const hash = window.location.hash || '#/';
            links.forEach(link => {
                if (link.getAttribute('href') === hash) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        });
    }
}
