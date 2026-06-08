import { api } from '../utils/data.js';

export class ProfilePage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.user = JSON.parse(localStorage.getItem('ff_user'));
        this.token = localStorage.getItem('ff_token');
    }

    async render() {
        if (!this.container) return;

        if (!this.user || !this.token) {
            window.location.hash = '#/login';
            return;
        }

        let purchases = [];
        try {
            const data = await api.getProfile(this.token);
            if (data.success) {
                this.user = data.user;
                localStorage.setItem('ff_user', JSON.stringify(this.user));
            }
            const pData = await api.getMyPurchases(this.token);
            if (pData.success) {
                purchases = pData.purchases || [];
            }
        } catch (e) {
            console.error(e);
        }

        const userAvatar = this.user.avatar || `https://ui-avatars.com/api/?name=${this.user.username}&background=7C3AED&color=fff&size=128`;
        
        this.container.innerHTML = `
            <div style="min-height: calc(100vh - 100px); padding: 40px 20px;">
                <div class="glass-panel animate-slide-up" style="max-width: 900px; margin: 0 auto; border-radius: 30px; overflow: hidden; position: relative;">
                    <!-- Banner -->
                    <div style="height: 200px; background: linear-gradient(135deg, rgba(124, 58, 237, 0.5), rgba(244, 63, 94, 0.5)), url('https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&q=80&w=1000') center/cover; position: relative;">
                        <div style="position: absolute; bottom: -50px; left: 40px; display: flex; align-items: flex-end; gap: 24px;">
                            <img src="${userAvatar}" alt="avatar" style="width: 100px; height: 100px; border-radius: 50%; border: 4px solid var(--bg-matte-black); box-shadow: 0 10px 25px rgba(0,0,0,0.5); object-fit: cover; background: var(--bg-matte-black);">
                            <div style="padding-bottom: 10px;">
                                <h2 class="text-heading-lg" style="color: white; text-shadow: 0 4px 10px rgba(0,0,0,0.5); margin: 0; line-height: 1;">${this.user.username}</h2>
                                <p class="text-caption" style="color: rgba(255,255,255,0.9); background: rgba(0,0,0,0.6); padding: 4px 12px; border-radius: 20px; display: inline-block; margin-top: 8px; border: 1px solid rgba(255,255,255,0.1);">Vai trò: <span style="color: var(--accent-warning); font-weight: bold;">${this.user.role.toUpperCase()}</span></p>
                            </div>
                        </div>
                    </div>

                    <div style="padding: 80px 40px 40px 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 32px;" id="profile-grid">
                        
                        <!-- Cột Trái: Thông tin -->
                        <div style="display: flex; flex-direction: column; gap: 24px;">
                            <!-- Thẻ Số Dư -->
                            <div style="background: linear-gradient(135deg, rgba(52, 211, 153, 0.1), rgba(16, 185, 129, 0.05)); border: 1px solid rgba(52, 211, 153, 0.2); border-radius: 20px; padding: 24px; position: relative; overflow: hidden;" class="pulse-hover">
                                <div style="position: absolute; top: -10px; right: -10px; font-size: 100px; opacity: 0.1; transform: rotate(15deg);">💰</div>
                                <h3 class="text-caption text-muted" style="margin-bottom: 8px; font-weight: 700; letter-spacing: 1px;">SỐ DƯ HIỆN TẠI</h3>
                                <div style="font-size: clamp(1.8rem, 4vw, 2.5rem); font-weight: 900; color: var(--accent-success); text-shadow: 0 0 20px rgba(52, 211, 153, 0.4); display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; word-break: break-word;">
                                    ${this.user.balance.toLocaleString('vi-VN')} <span style="font-size: 1.2rem; font-weight: 600; flex-shrink: 0;">Lúa</span>
                                </div>
                                <button class="btn btn-primary btn-shimmer" style="margin-top: 20px; padding: 12px 24px; width: 100%; border-radius: 16px; font-size: 1rem;" onclick="window.location.hash='#/deposit'">Nạp Thêm Lúa Ngay</button>
                            </div>

                            <!-- Thông tin cá nhân -->
                            <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 20px; padding: 24px;">
                                <h3 class="text-heading-md" style="margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(167, 139, 250, 0.2); display: flex; align-items: center; justify-content: center;">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                    </div>
                                    Chi tiết tài khoản
                                </h3>
                                <div style="display: flex; flex-direction: column; gap: 16px;">
                                    <div style="display: flex; justify-content: space-between; border-bottom: 1px dashed rgba(255,255,255,0.05); padding-bottom: 12px;">
                                        <span class="text-muted">Đăng nhập qua</span>
                                        <strong style="color: white; text-transform: capitalize;">${this.user.provider || 'Hệ thống'}</strong>
                                    </div>
                                    <div style="display: flex; justify-content: space-between; border-bottom: 1px dashed rgba(255,255,255,0.05); padding-bottom: 12px;">
                                        <span class="text-muted">Mã Định Danh (ID)</span>
                                        <strong style="color: white; font-family: var(--font-mono);">#${(this.user.id || '00000000').substring(0, 8)}</strong>
                                    </div>
                                    <div style="display: flex; justify-content: space-between;">
                                        <span class="text-muted">Ngày tham gia</span>
                                        <strong style="color: white;">Hôm nay</strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Cột Phải: Bảo mật -->
                        <div style="display: flex; flex-direction: column; gap: 24px;">
                            <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 20px; padding: 24px; height: 100%; display: flex; flex-direction: column;">
                                <h3 class="text-heading-md" style="margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(251, 191, 36, 0.2); display: flex; align-items: center; justify-content: center;">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-warning)" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                    </div>
                                    Bảo mật (2FA)
                                </h3>
                                
                                <div style="flex-grow: 1; display: flex; flex-direction: column; justify-content: center;">
                                    ${this.user.twoFactorEnabled ? `
                                        <div style="background: rgba(52, 211, 153, 0.1); padding: 32px 20px; border-radius: 16px; text-align: center; border: 1px solid rgba(52, 211, 153, 0.2);">
                                            <div style="width: 64px; height: 64px; border-radius: 50%; background: rgba(52, 211, 153, 0.2); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px auto;">
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                            </div>
                                            <h4 class="text-heading-md" style="color: var(--accent-success); margin-bottom: 8px;">Đã bảo vệ tối đa</h4>
                                            <p class="text-body text-muted" style="font-size: 0.95rem;">Tài khoản của bạn đang được an toàn với mã xác minh Google Authenticator.</p>
                                        </div>
                                    ` : `
                                        <div id="2fa-setup-section" style="background: rgba(244, 63, 94, 0.05); padding: 24px 20px; border-radius: 16px; text-align: center; border: 1px solid rgba(244, 63, 94, 0.2);">
                                            <div style="width: 56px; height: 56px; border-radius: 50%; background: rgba(244, 63, 94, 0.15); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px auto;">
                                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cta)" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                                            </div>
                                            <h4 class="text-heading-md" style="color: var(--accent-cta); margin-bottom: 8px;">Nguy cơ bảo mật</h4>
                                            <p class="text-body text-muted" style="margin-bottom: 24px; font-size: 0.95rem;">Tài khoản chưa được bật xác minh 2 bước. Rất dễ bị tấn công!</p>
                                            <button class="btn btn-cta btn-shimmer" id="btn-setup-2fa" style="width: 100%; padding: 12px; border-radius: 14px;">Bật Bảo Vệ 2FA</button>
                                        </div>
                                        
                                        <div id="2fa-qr-section" style="display: none; text-align: center; background: rgba(255,255,255,0.02); padding: 24px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05);">
                                            <p class="text-caption text-muted" style="margin-bottom: 16px;">1. Quét mã này bằng Google Authenticator</p>
                                            <img id="qr-code-img" src="" style="width: 160px; height: 160px; border-radius: 12px; border: 4px solid white; margin-bottom: 20px; box-shadow: 0 8px 20px rgba(0,0,0,0.4);">
                                            
                                            <p class="text-caption text-muted" style="margin-bottom: 12px;">2. Nhập mã 6 số để xác nhận</p>
                                            <div style="display: flex; gap: 8px; justify-content: center;">
                                                <input type="text" id="otp-input" class="glass-input" placeholder="000000" maxlength="6" style="width: 120px; text-align: center; font-size: 1.25rem; letter-spacing: 4px; font-family: var(--font-mono); padding: 10px;">
                                                <button class="btn btn-primary" id="btn-verify-2fa" style="padding: 10px 20px; border-radius: 12px;">Duyệt</button>
                                            </div>
                                        </div>
                                    `}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Purchase History Section -->
                <div id="history-section" class="glass-panel animate-slide-up" style="max-width: 900px; margin: 32px auto 0 auto; border-radius: 20px; padding: 24px;">
                    <h3 class="text-heading-md" style="margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                        <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(52, 211, 153, 0.2); display: flex; align-items: center; justify-content: center;">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        </div>
                        Lịch Sử Mua Hàng
                    </h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; text-align: left;">
                            <thead>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); color: var(--text-muted); font-size: 0.85rem;">
                                    <th style="padding: 12px 8px; font-weight: normal;">Mã Đơn</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Sản Phẩm</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Giá</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Tài Khoản / Mật Khẩu</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Trạng Thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${purchases.length === 0 ? `
                                    <tr>
                                        <td colspan="5" style="text-align: center; padding: 30px; color: var(--text-muted);">Bạn chưa mua sản phẩm nào. <a href="#/catalog" style="color: var(--accent-cta);">Mua ngay!</a></td>
                                    </tr>
                                ` : purchases.map(p => `
                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                                        <td style="padding: 12px 8px; font-family: var(--font-mono); font-size: 0.85rem;">#${(p.id||'').substring(0,8)}</td>
                                        <td style="padding: 12px 8px;">${p.title}</td>
                                        <td style="padding: 12px 8px; color: var(--accent-success); font-weight: bold;">${(p.price||0).toLocaleString('vi-VN')} Lúa</td>
                                        <td style="padding: 12px 8px;">
                                            <div style="background: rgba(0,0,0,0.3); padding: 4px 8px; border-radius: 4px; display: inline-block; font-size: 0.8rem;">
                                                <span style="color: var(--text-muted);">ID:</span> ${p.username} <br/>
                                                <span style="color: var(--text-muted);">Pass:</span> ${p.password}
                                            </div>
                                        </td>
                                        <td style="padding: 12px 8px;"><span style="color: var(--accent-success); background: rgba(16, 185, 129, 0.1); padding: 4px 8px; border-radius: 12px; font-size: 0.75rem;">Đã Nhận</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <style>
                @media (max-width: 768px) {
                    #profile-grid {
                        grid-template-columns: 1fr !important;
                        padding: 80px 20px 20px 20px !important;
                        gap: 20px !important;
                    }
                }
            </style>
        `;

        this.bindEvents();

        if (window.location.hash.includes('?tab=history')) {
            setTimeout(() => {
                const historyEl = document.getElementById('history-section');
                if (historyEl) historyEl.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    }

    bindEvents() {
        const btnLogout = document.getElementById('btn-logout');
        if (btnLogout) {
            btnLogout.addEventListener('click', () => {
                localStorage.removeItem('ff_token');
                localStorage.removeItem('ff_user');
                window.dispatchEvent(new Event('userStateChange'));
                window.location.hash = '#/login';
            });
        }

        const btnSetup2FA = document.getElementById('btn-setup-2fa');
        if (btnSetup2FA) {
            btnSetup2FA.addEventListener('click', async () => {
                try {
                    btnSetup2FA.innerText = 'Đang tải...';
                    // Dummy mock for 2FA setup
                    const data = { success: true, qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=mock-2fa-secret' };
                    // const res = await fetch('http://localhost:3000/api/profile/2fa/setup', ...);
                    // const data = await res.json();
                    
                    if (data.success) {
                        document.getElementById('2fa-setup-section').style.display = 'none';
                        document.getElementById('2fa-qr-section').style.display = 'block';
                        document.getElementById('qr-code-img').src = data.qrCodeUrl;
                    } else {
                        alert('Lỗi: ' + data.message);
                        btnSetup2FA.innerText = 'Bật 2FA ngay';
                    }
                } catch (e) {
                    alert('Lỗi kết nối server');
                    btnSetup2FA.innerText = 'Bật 2FA ngay';
                }
            });
        }

        const btnVerify2FA = document.getElementById('btn-verify-2fa');
        if (btnVerify2FA) {
            btnVerify2FA.addEventListener('click', async () => {
                const token = document.getElementById('otp-input').value;
                if (!token || token.length !== 6) {
                    alert('Vui lòng nhập đúng 6 số!');
                    return;
                }

                try {
                    // Dummy mock for 2FA verify
                    const data = { success: true };
                    
                    if (data.success) {
                        alert('Tuyệt vời! Bạn đã bật 2FA thành công.');
                        this.render(); // Tải lại trang
                    } else {
                        alert('Lỗi: ' + data.message);
                    }
                } catch (e) {
                    alert('Lỗi kết nối server');
                }
            });
        }
    }
}
