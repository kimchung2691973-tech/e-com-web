export class Footer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.render();
    }

    render() {
        if (!this.container) return;
        this.container.innerHTML = `
            <footer style="margin-top: var(--space-2xl); padding: var(--space-2xl) 0; border-top: 1px solid rgba(255,255,255,0.05); background: rgba(0,0,0,0.3); backdrop-filter: blur(10px);">
                <div class="container footer-content" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-xl);">
                    
                    <!-- Giới Thiệu -->
                    <div class="footer-col" style="flex: 1; min-width: 280px;">
                        <h3 class="text-heading-md text-gradient" style="margin-bottom: 12px;">FF Shop</h3>
                        <p class="text-body" style="color: var(--text-muted); max-width: 400px; margin: 0;">
                            Trùm bán tài khoản Free Fire mượt mà, uy tín, tự động 100%. Giao dịch nhanh chóng, bảo mật tuyệt đối.
                        </p>
                    </div>

                    <!-- Kết Nối Với Chúng Tôi -->
                    <div class="footer-col footer-social" style="display: flex; flex-direction: column; align-items: flex-start;">
                        <h4 class="text-heading-sm" style="margin-bottom: 16px; color: white;">Kết Nối Với Chúng Tôi</h4>
                        <div class="social-links" style="display: flex; gap: 16px;">
                            <a href="#" class="social-icon" style="color: #1877F2;" title="Facebook">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                            </a>
                            <a href="#" class="social-icon" style="color: #FF0000;" title="YouTube">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.17C2.12 8.44 2 10.15 2 12c0 1.85.12 3.56.5 4.83a3.5 3.5 0 0 0 2.45 2.45C6.44 19.88 10.15 20 12 20c1.85 0 5.56-.12 7.05-.72a3.5 3.5 0 0 0 2.45-2.45C21.88 15.56 22 13.85 22 12c0-1.85-.12-3.56-.5-4.83a3.5 3.5 0 0 0-2.45-2.45C17.56 4.12 13.85 4 12 4c-1.85 0-5.56.12-7.05.72A3.5 3.5 0 0 0 2.5 7.17Z"/><path d="m10 15 5-3-5-3v6Z"/></svg>
                            </a>
                            <a href="#" class="social-icon" style="color: #5865F2;" title="Cộng Đồng">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div class="container" style="margin-top: var(--space-2xl); padding-top: var(--space-lg); border-top: 1px solid rgba(255,255,255,0.05); text-align: center;">
                    <p class="text-caption" style="color: var(--text-muted);">© 2026 FF Shop. All rights reserved. Vận hành tự động 24/7.</p>
                </div>
            </footer>
            <style>
                .social-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 48px;
                    height: 48px;
                    border-radius: 14px;
                    background: rgba(255,255,255,0.05);
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .social-icon:hover {
                    transform: translateY(-5px) scale(1.1);
                    background: rgba(255,255,255,0.1);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.4);
                    border-color: currentColor;
                }
                
                @media (max-width: 768px) {
                    .footer-content {
                        flex-direction: column !important;
                        text-align: center !important;
                        gap: 32px !important;
                    }
                    .footer-col p {
                        margin: 0 auto !important;
                    }
                    .footer-social {
                        align-items: center !important;
                    }
                }
            </style>
        `;
    }
}
