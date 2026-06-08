import * as THREE from '/three.js-master/three.js-master/build/three.module.js';
import { api } from '../utils/data.js';

export class LoginPage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render() {
        if (!this.container) return;

        this.container.innerHTML = `
            <div id="login-3d-bg" style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100vw; height: 100vh; z-index: -1; pointer-events: none;"></div>
            
            <div style="min-height: calc(100vh - 100px); display: flex; align-items: center; justify-content: center; padding: 20px;">
                <div class="glass-panel" style="width: 100%; max-width: 420px; padding: 40px; border-radius: 24px; position: relative; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);">
                    <div style="position: absolute; top: -50px; right: -50px; width: 100px; height: 100px; background: var(--accent-primary); filter: blur(50px); opacity: 0.5; border-radius: 50%;"></div>
                    <div style="position: absolute; bottom: -50px; left: -50px; width: 100px; height: 100px; background: var(--accent-cta); filter: blur(50px); opacity: 0.5; border-radius: 50%;"></div>
                    
                    <div style="text-align: center; margin-bottom: 32px; position: relative; z-index: 1;">
                        <h2 class="text-heading-lg text-gradient" style="margin-bottom: 8px;">Đăng Nhập</h2>
                        <p class="text-body text-muted">Chào mừng trở lại FF Shop!</p>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 20px; position: relative; z-index: 1;">
                        <div>
                            <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Tài khoản</label>
                            <input type="text" id="login-user" class="glass-input" placeholder="Nhập tên đăng nhập" style="width: 100%; padding: 14px;">
                        </div>
                        
                        <div>
                            <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Mật khẩu</label>
                            <input type="password" id="login-pass" class="glass-input" placeholder="Nhập mật khẩu" style="width: 100%; padding: 14px;">
                        </div>

                        <button class="btn btn-primary btn-shimmer" id="btn-submit-login" style="width: 100%; padding: 16px; margin-top: 12px; font-size: 1rem;">Chiến Thôi!</button>
                    </div>

                    <div style="display: flex; align-items: center; margin: 24px 0;">
                        <div style="flex: 1; height: 1px; background: rgba(255,255,255,0.1);"></div>
                        <span class="text-caption text-muted" style="padding: 0 16px;">HOẶC</span>
                        <div style="flex: 1; height: 1px; background: rgba(255,255,255,0.1);"></div>
                    </div>

                    <div style="display: flex; gap: 16px; justify-content: center;">
                        <button class="btn" id="btn-login-discord" style="width: 44px; height: 44px; padding: 0; border-radius: 50%; background: #5865F2; color: white; border: none; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(88, 101, 242, 0.3); transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            <svg width="22" height="22" viewBox="0 0 127.14 96.36" fill="white"><path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.31,60,73.31,53s5-12.74,11.43-12.74S96.1,46,96,53,91.08,65.69,84.69,65.69Z"/></svg>
                        </button>
                        <div id="google-btn-wrapper" style="width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: white; box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1); cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            <button class="btn" id="btn-login-google" style="width: 100%; height: 100%; padding: 0; background: transparent; border: none; display: flex; align-items: center; justify-content: center;">
                                <svg width="22" height="22" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
                            </button>
                        </div>
                    </div>

                    <div style="text-align: center; margin-top: 32px; position: relative; z-index: 1;">
                        <p class="text-body" style="font-size: 0.95rem;">
                            Chưa có tài khoản? <a href="#/register" style="color: var(--accent-cta); font-weight: 600;">Đăng Ký Ngay</a>
                        </p>
                    </div>
                </div>
            </div>
        `;

        this.init3DBackground();
        this.bindEvents();
    }

    init3DBackground() {
        const container = document.getElementById('login-3d-bg');
        if (!container) return;

        // Kiểm tra thiết bị có đủ cấu hình chạy 3D mượt không
        let isCapable = true;
        if (typeof navigator !== 'undefined') {
            if (navigator.deviceMemory && navigator.deviceMemory < 4) isCapable = false;
            if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) isCapable = false;
        }
        // Trên màn hình nhỏ (điện thoại) ưu tiên tắt 3D để tiết kiệm pin & mượt hơn
        if (window.innerWidth < 768) isCapable = false;

        if (!isCapable) {
            // Hiệu ứng CSS đơn giản, nhẹ nhàng thay thế
            container.style.background = 'linear-gradient(135deg, #07070a 0%, #0f0f23 100%)';
            container.innerHTML = `
                <div style="position: absolute; top: 20%; left: 30%; width: 50vw; height: 50vw; background: rgba(124, 58, 237, 0.15); filter: blur(80px); border-radius: 50%; animation: float 6s ease-in-out infinite;"></div>
                <style>@keyframes float { 0% {transform: translateY(0px) scale(1);} 50% {transform: translateY(-20px) scale(1.05);} 100% {transform: translateY(0px) scale(1);} }</style>
            `;
            return;
        }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(window.innerWidth, window.innerHeight);
        container.appendChild(renderer.domElement);

        // Tạo mảng các khối lập phương wireframe
        const geometry = new THREE.IcosahedronGeometry(1, 0);
        const material = new THREE.MeshBasicMaterial({ 
            color: 0x7C3AED, 
            wireframe: true, 
            transparent: true, 
            opacity: 0.15 
        });

        const particles = new THREE.Group();
        for(let i=0; i<30; i++) {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 10 - 5
            );
            mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
            const scale = Math.random() * 0.5 + 0.5;
            mesh.scale.set(scale, scale, scale);
            particles.add(mesh);
        }
        scene.add(particles);

        camera.position.z = 5;

        // Xử lý di chuột
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        const onDocumentMouseMove = (event) => {
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);
        };
        document.addEventListener('mousemove', onDocumentMouseMove);

        const animate = () => {
            if (!document.getElementById('login-3d-bg')) {
                document.removeEventListener('mousemove', onDocumentMouseMove);
                return; // Cleanup khi đổi trang
            }
            
            requestAnimationFrame(animate);

            targetX = mouseX * 0.001;
            targetY = mouseY * 0.001;

            particles.rotation.y += 0.002;
            particles.rotation.x += 0.001;

            particles.rotation.x += 0.05 * (targetY - particles.rotation.x);
            particles.rotation.y += 0.05 * (targetX - particles.rotation.y);

            renderer.render(scene, camera);
        };

        animate();

        window.addEventListener('resize', () => {
            if (!document.getElementById('login-3d-bg')) return;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    bindEvents() {
        // --- GOOGLE OAUTH ---
        const handleGoogleCallback = async (response) => {
            try {
                // Decode JWT Token from Google
                const base64Url = response.credential.split('.')[1];
                const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
                    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                }).join(''));
                
                const userInfo = JSON.parse(jsonPayload);
                
                // Gọi API backend giả lập để lưu vào LocalStorage
                const data = await api.realOAuthLogin({ provider: 'google', userInfo });
                
                if (data.success) {
                    localStorage.setItem('ff_token', data.token);
                    localStorage.setItem('ff_user', JSON.stringify(data.user));
                    window.dispatchEvent(new Event('userStateChange'));
                    window.location.hash = '#/'; // Về trang chủ
                } else {
                    alert('Lỗi: ' + data.message);
                }
            } catch (err) {
                console.error("Google Login Error: ", err);
                alert("Đăng nhập Google thất bại!");
            }
        };

        const btnGoogle = document.getElementById('btn-login-google');
        if (btnGoogle && window.google) {
            window.google.accounts.id.initialize({
                client_id: 'YOUR_GOOGLE_CLIENT_ID', // TODO: User needs to replace this
                callback: handleGoogleCallback
            });
            
            // Xử lý click button Google custom
            btnGoogle.addEventListener('click', () => {
                // Gọi One Tap prompt hoặc custom logic vì custom button bị cản trở bởi policy mới
                window.google.accounts.id.prompt();
            });

            // Không ẩn nút custom nữa để giữ nguyên SVG đẹp
            // btnGoogle.style.display = 'none';
            
            // Đặt Google Container đè lên trên và làm trong suốt để bắt click
            const googleContainer = document.createElement('div');
            googleContainer.style.position = 'absolute';
            googleContainer.style.top = '0';
            googleContainer.style.left = '0';
            googleContainer.style.width = '100%';
            googleContainer.style.height = '100%';
            googleContainer.style.opacity = '0'; 
            googleContainer.style.overflow = 'hidden';
            googleContainer.style.cursor = 'pointer';
            
            // Parent (google-btn-wrapper) phải có position relative
            btnGoogle.parentNode.style.position = 'relative';
            btnGoogle.parentNode.appendChild(googleContainer);
            
            window.google.accounts.id.renderButton(
                googleContainer,
                { theme: "outline", size: "large", type: "icon", shape: "circle" } 
            );
        }

        // --- DISCORD OAUTH ---
        const btnDiscord = document.getElementById('btn-login-discord');
        if (btnDiscord) {
            btnDiscord.addEventListener('click', () => {
                const CLIENT_ID = 'YOUR_DISCORD_CLIENT_ID'; // TODO: User needs to replace this
                const redirectUri = encodeURIComponent(window.location.origin + window.location.pathname + '#/oauth-callback');
                const discordAuthUrl = `https://discord.com/api/oauth2/authorize?client_id=${CLIENT_ID}&redirect_uri=${redirectUri}&response_type=token&scope=identify%20email`;
                
                window.location.href = discordAuthUrl;
            });
        }

        // --- LOGIN THƯỜNG ---
        const btnLogin = document.getElementById('btn-submit-login');
        if (!btnLogin) return;

        btnLogin.addEventListener('click', async () => {
            const user = document.getElementById('login-user').value;
            const pass = document.getElementById('login-pass').value;
            
            if (!user || !pass) {
                alert("Vui lòng nhập tài khoản mật khẩu!");
                return;
            }

            const originalText = btnLogin.innerText;
            btnLogin.innerText = 'Đang đăng nhập...';
            btnLogin.style.pointerEvents = 'none';

            try {
                const data = await api.login({ username: user, password: pass });
                
                if (data.success) {
                    localStorage.setItem('ff_token', data.token);
                    localStorage.setItem('ff_user', JSON.stringify(data.user));
                    window.dispatchEvent(new Event('userStateChange'));
                    window.location.hash = '#/'; // Về trang chủ
                } else {
                    alert('Lỗi: ' + data.message);
                }
            } catch (err) {
                alert('Lỗi kết nối server!');
            } finally {
                btnLogin.innerText = originalText;
                btnLogin.style.pointerEvents = 'auto';
            }
        });
    }
}
