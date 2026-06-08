export class Header {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.render();
        this.bindEvents();
    }

    render() {
        if (!this.container) return;
        this.container.innerHTML = `
            <header class="floating-header glass-panel" style="position: fixed; top: 16px; left: 50%; transform: translateX(-50%); width: calc(100% - 32px); max-width: 1200px; height: 68px; border-radius: 24px; z-index: 100; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; border: 1px solid rgba(255,255,255,0.08); background: rgba(15, 15, 20, 0.45); backdrop-filter: blur(16px); box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                <!-- Bên trái: Nút Menu -->
                <div id="menu-toggle" style="width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.03); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); border: 1px solid rgba(255,255,255,0.05);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </div>
                
                <!-- Chính giữa: Logo -->
                <div class="logo" style="position: absolute; left: 50%; transform: translateX(-50%); cursor: pointer;">
                    <h1 class="text-heading-lg text-gradient" style="margin: 0; font-weight: 800; letter-spacing: 1px; text-shadow: 0 0 20px rgba(124, 58, 237, 0.5); transition: text-shadow 0.3s ease;">FF SHOP</h1>
                </div>
                
                <!-- Bên phải: Auth Area -->
                <div class="header-actions" style="z-index: 2;">
                    <div id="header-auth-area">
                        <!-- Rendered by JS -->
                    </div>
                </div>
            </header>
            <style>
                #menu-toggle:hover {
                    background: rgba(255,255,255,0.1) !important;
                    transform: scale(1.05);
                    box-shadow: 0 0 15px rgba(255,255,255,0.1);
                }
                .logo:hover h1 {
                    text-shadow: 0 0 30px rgba(167, 139, 250, 0.8) !important;
                }
                
                /* Mobile Responsiveness cho Navbar */
                @media (max-width: 768px) {
                    .floating-header {
                        height: 60px !important;
                        padding: 0 12px !important;
                        top: 10px !important;
                        width: calc(100% - 20px) !important;
                        border-radius: 18px !important;
                    }
                    .logo h1 {
                        font-size: 1.3rem !important;
                    }
                    #btn-open-auth {
                        padding: 8px 16px !important;
                        font-size: 0.85rem !important;
                    }
                }
            </style>
        `;

        this.updateAuthUI();

        // Lắng nghe thay đổi trạng thái user
        window.addEventListener('userStateChange', () => this.updateAuthUI());
    }

    updateAuthUI() {
        const authArea = document.getElementById('header-auth-area');
        if (!authArea) return;

        const token = localStorage.getItem('ff_token');
        const userStr = localStorage.getItem('ff_user');

        if (token && userStr) {
            const user = JSON.parse(userStr);
            authArea.innerHTML = `
                <div style="display: flex; align-items: center; gap: 16px;">
                    <div style="text-align: right; display: none; @media(min-width: 768px) { display: block; }">
                        <div class="text-caption" style="color: var(--accent-success); font-weight: bold; font-size: 1rem; text-shadow: 0 0 10px rgba(16, 185, 129, 0.3);">${(user.balance || 0).toLocaleString('vi-VN')} Lúa</div>
                    </div>
                    <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem; cursor: pointer; border: 2px solid rgba(255,255,255,0.2); box-shadow: 0 4px 10px rgba(124, 58, 237, 0.3); transition: transform 0.3s;" title="${user.username}" onclick="window.location.hash='#/profile'" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                        ${user.username.charAt(0).toUpperCase()}
                    </div>
                    <button class="btn btn-sm" id="btn-logout" style="padding: 12px; border-radius: 14px; background: #ff4d4f; color: white; border: none; display: flex; align-items: center; justify-content: center; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); box-shadow: 0 4px 15px rgba(255, 77, 79, 0.4);" title="Đăng xuất" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                            <polyline points="16 17 21 12 16 7"></polyline>
                            <line x1="21" y1="12" x2="9" y2="12"></line>
                        </svg>
                    </button>
                </div>
            `;
            document.getElementById('btn-logout').addEventListener('click', () => {
                localStorage.removeItem('ff_token');
                localStorage.removeItem('ff_user');
                window.dispatchEvent(new Event('userStateChange'));
                window.location.hash = '#/';
            });
        } else {
            authArea.innerHTML = `
                <button class="btn btn-cta btn-shimmer" id="btn-open-auth" style="padding: 10px 24px; border-radius: 20px; font-weight: 600; font-size: 0.95rem;">
                    <span id="btn-login-header">Vào Việc</span>
                </button>
            `;
            document.getElementById('btn-open-auth').addEventListener('click', () => {
                window.location.hash = '#/login';
            });
        }
    }

    bindEvents() {
        const menuToggle = document.getElementById('menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                document.dispatchEvent(new Event('toggleSidebar'));
            });
        }

        const logo = this.container.querySelector('.logo h1');
        if (logo) {
            logo.addEventListener('click', () => {
                window.location.hash = '#/';
            });
        }
    }
}
