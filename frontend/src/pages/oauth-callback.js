import { api } from '../utils/data.js';

export class OAuthCallbackPage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    async render() {
        if (!this.container) return;

        this.container.innerHTML = `
            <div style="min-height: calc(100vh - 100px); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px;">
                <div class="glass-panel" style="padding: 40px; border-radius: 24px; text-align: center; max-width: 400px; width: 100%;">
                    <div style="width: 50px; height: 50px; border: 4px solid var(--accent-cta); border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 24px auto;"></div>
                    <h2 class="text-heading-md" style="color: white; margin-bottom: 8px;">Đang xác thực...</h2>
                    <p class="text-body text-muted" id="oauth-status-text">Vui lòng đợi hệ thống đồng bộ dữ liệu với Discord</p>
                </div>
            </div>
            <style>
                @keyframes spin { 100% { transform: rotate(360deg); } }
            </style>
        `;

        await this.handleDiscordCallback();
    }

    async handleDiscordCallback() {
        const statusText = document.getElementById('oauth-status-text');
        try {
            // Lấy hash từ url: #/oauth-callback#access_token=...&token_type=Bearer&expires_in=...
            const hash = window.location.hash.substring(window.location.hash.indexOf('access_token'));
            const params = new URLSearchParams(hash);
            const accessToken = params.get('access_token');
            const tokenType = params.get('token_type');

            if (!accessToken) {
                throw new Error("Không tìm thấy mã xác thực!");
            }

            // Fetch thông tin user từ Discord API
            const response = await fetch('https://discord.com/api/users/@me', {
                headers: {
                    authorization: `${tokenType} ${accessToken}`,
                },
            });

            if (!response.ok) {
                throw new Error("Không thể kết nối với Discord!");
            }

            const discordUser = await response.json();
            
            // Format dữ liệu gửi vào mock api
            const userInfo = {
                id: discordUser.id,
                name: discordUser.global_name || discordUser.username,
                email: discordUser.email || '',
                picture: discordUser.avatar ? `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.png` : ''
            };

            const data = await api.realOAuthLogin({ provider: 'discord', userInfo });

            if (data.success) {
                localStorage.setItem('ff_token', data.token);
                localStorage.setItem('ff_user', JSON.stringify(data.user));
                window.dispatchEvent(new Event('userStateChange'));
                if (statusText) statusText.innerText = "Đăng nhập thành công! Đang chuyển hướng...";
                
                setTimeout(() => {
                    window.location.hash = '#/'; // Về trang chủ
                }, 1000);
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            console.error("Discord OAuth Error:", error);
            if (statusText) statusText.innerText = "Lỗi xác thực: " + error.message;
            setTimeout(() => {
                window.location.hash = '#/login';
            }, 3000);
        }
    }
}
