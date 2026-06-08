import * as THREE from '/three.js-master/three.js-master/build/three.module.js';
import { api } from '../utils/data.js';

export class DepositPage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.bankInfo = null;
    }

    async render() {
        if (!this.container) return;

        // Lấy thông tin ngân hàng từ BE
        try {
            const data = await api.getBankInfo();
            if (data.success) {
                this.bankInfo = data;
            }
        } catch (e) {
            console.error('Lấy thông tin Bank lỗi:', e);
        }

        this.container.innerHTML = `
            <style>
                .tab-btn {
                    padding: 12px 24px;
                    border-radius: 30px;
                    background: transparent;
                    color: var(--text-muted);
                    font-weight: 600;
                    border: 1px solid transparent;
                    transition: all 0.3s ease;
                }
                .tab-btn.active {
                    background: rgba(124, 58, 237, 0.1);
                    color: var(--accent-secondary);
                    border: 1px solid rgba(167, 139, 250, 0.3);
                }
                .bank-deposit-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 40px;
                }
                @media (max-width: 768px) {
                    .bank-deposit-grid {
                        grid-template-columns: 1fr;
                        gap: 24px;
                    }
                    .tab-btn {
                        padding: 10px 16px;
                        font-size: 0.85rem;
                    }
                    #hologram-card-container {
                        height: 300px !important;
                    }
                }
                
                /* Hiệu ứng cho thanh thông báo nạp tiền */
                .deposit-notice-bar {
                    background: linear-gradient(90deg, rgba(52, 211, 153, 0.15) 0%, rgba(5, 150, 105, 0.15) 100%);
                    border: 1px solid rgba(52, 211, 153, 0.3);
                    border-radius: 12px;
                    padding: 16px 20px;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 24px;
                    position: relative;
                    overflow: hidden;
                    animation: pulse-border 2s infinite;
                }
                .deposit-notice-bar::after {
                    content: '';
                    position: absolute;
                    top: 0; left: -100%;
                    width: 50%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                    animation: shimmer-sweep 3s infinite;
                }
                @keyframes pulse-border {
                    0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.4); }
                    70% { box-shadow: 0 0 0 10px rgba(52, 211, 153, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
                }
                
                /* Animations for showing/hiding content */
                @keyframes slideUpFade {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeOut {
                    from { opacity: 1; transform: scale(1); }
                    to { opacity: 0; transform: scale(0.95); }
                }
                .animate-slide-up {
                    animation: slideUpFade 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                }
                .animate-fade-out {
                    animation: fadeOut 0.3s ease forwards;
                    pointer-events: none;
                }
            </style>
            
            <section class="section animate-slide-up" style="max-width: 900px; margin: 0 auto;">
                <h2 class="text-heading-xl text-gradient" style="text-align: center; margin-bottom: var(--space-2xl);">Nạp Lúa Thần Tốc</h2>

                <!-- Thanh thông báo Nạp Tiền nổi bật -->
                <div class="deposit-notice-bar">
                    <div style="font-size: 1.5rem; filter: drop-shadow(0 0 8px rgba(52,211,153,0.8)); animation: bounce 2s infinite;">⚡</div>
                    <div>
                        <strong style="color: var(--accent-success); font-size: 1.05rem;">Hệ Thống Phê Duyệt An Toàn</strong>
                        <p class="text-body" style="margin: 4px 0 0 0; color: var(--text-primary); font-size: 0.95rem;">Sau khi chuyển khoản và xác nhận, yêu cầu của bạn sẽ được Admin duyệt nhanh chóng trong <strong>5 - 10 phút</strong> nha ný!</p>
                    </div>
                </div>

                <!-- Tabs Nạp Tiền -->
                <div style="display: flex; justify-content: center; gap: 16px; margin-bottom: 40px;">
                    <button class="tab-btn active" id="tab-bank">Chuyển Khoản 24/7 (Khuyên dùng)</button>
                    <button class="tab-btn" id="tab-card">Nạp Thẻ Cào (Phí 20%)</button>
                </div>

                <div id="deposit-content">
                    <!-- Sẽ render Bank hoặc Card dựa theo Tab -->
                </div>
            </section>
        `;

        this.renderBankDeposit();
        this.bindEvents();
    }

    renderBankDeposit() {
        const content = document.getElementById('deposit-content');
        if (!content) return;

        content.innerHTML = `
            <div class="bank-deposit-grid">
                <!-- 3D Card Area -->
                <div style="display: flex; flex-direction: column; align-items: center; position: relative;">
                    <div id="qr-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 400px; background: rgba(15, 15, 20, 0.85); backdrop-filter: blur(12px); z-index: 10; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 20px; border: 1px dashed rgba(255,255,255,0.2);">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cta)" stroke-width="2" style="margin-bottom: 16px;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                        <h4 class="text-heading-md" style="color: white; margin-bottom: 8px;">Chưa Có Số Tiền</h4>
                        <p class="text-caption text-muted" style="text-align: center; padding: 0 20px;">Vui lòng nhập số lúa muốn nạp để hệ thống tạo mã QR chính xác.</p>
                    </div>
                    <div id="hologram-card-container" style="width: 100%; height: 400px; border-radius: 20px; overflow: hidden; position: relative;">
                        <!-- Canvas 3D -->
                    </div>
                    <p class="text-caption" style="margin-top: 16px; color: var(--accent-secondary);" id="qr-hint" style="display: none;">💡 Rê chuột để xem hiệu ứng phản quang 3D</p>
                </div>

                <!-- Form Area -->
                <div class="glass-panel" style="padding: 32px;">
                    <h3 class="text-heading-md" style="margin-bottom: 24px;">Thông Tin Chuyển Khoản</h3>
                    
                    <div style="margin-bottom: 24px;">
                        <label class="text-caption" style="display: block; margin-bottom: 8px;">Nhập số lúa muốn nạp (VNĐ)</label>
                        <input type="number" id="deposit-amount" class="glass-input text-heading-md" style="width: 100%; padding: 16px;" placeholder="Tối thiểu: 10000" min="10000">
                    </div>

                    <div id="bank-details-block" style="display: none;">
                        <div style="background: rgba(0,0,0,0.3); padding: 16px; border-radius: 12px; margin-bottom: 24px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                                <span class="text-muted">Ngân Hàng:</span>
                                <strong style="color: white;">${this.bankInfo ? this.bankInfo.bankId : 'MB Bank'}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                                <span class="text-muted">Chủ TK:</span>
                                <strong style="color: white;">${this.bankInfo ? this.bankInfo.accountName : 'BUI BA DAT'}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span class="text-muted">Số TK:</span>
                                <strong style="color: var(--accent-success);">${this.bankInfo ? this.bankInfo.accountNo : '0985386977'}</strong>
                            </div>
                        </div>

                        <div style="padding: 16px; background: rgba(244, 63, 94, 0.1); border-left: 4px solid var(--accent-cta); border-radius: 4px; margin-bottom: 24px;">
                            <p class="text-caption" style="color: var(--text-primary);">
                                <span style="color: var(--accent-cta); font-weight: bold;">Lưu ý:</span> Nội dung chuyển khoản phải ghi đúng cú pháp ở mã QR. Nếu sai liên hệ Admin để được cộng tay!
                            </p>
                        </div>

                        <button class="btn btn-primary btn-shimmer" style="width: 100%; padding: 16px;" id="btn-confirm-deposit">Đã Chuyển Xong</button>
                    </div>
                </div>
            </div>
        `;

        this.init3DCard();

        // Lắng nghe thay đổi số tiền để cập nhật mã QR và hiển thị
        const amountInput = document.getElementById('deposit-amount');
        const qrOverlay = document.getElementById('qr-overlay');
        const bankDetailsBlock = document.getElementById('bank-details-block');
        const qrHint = document.getElementById('qr-hint');
        
        if (amountInput) {
            let overlayTimeout, bankBlockTimeout, hintTimeout;
            
            amountInput.addEventListener('input', (e) => {
                const val = e.target.value;
                if (val && val >= 10000) {
                    this.updateQR(val);
                    if (qrOverlay) {
                        clearTimeout(overlayTimeout);
                        qrOverlay.classList.remove('animate-slide-up');
                        qrOverlay.classList.add('animate-fade-out');
                        overlayTimeout = setTimeout(() => { qrOverlay.style.display = 'none'; }, 300);
                    }
                    if (bankDetailsBlock) {
                        clearTimeout(bankBlockTimeout);
                        bankDetailsBlock.style.display = 'block';
                        bankDetailsBlock.classList.remove('animate-fade-out');
                        bankDetailsBlock.classList.add('animate-slide-up');
                    }
                    if (qrHint) {
                        clearTimeout(hintTimeout);
                        qrHint.style.display = 'block';
                        qrHint.classList.remove('animate-fade-out');
                        qrHint.classList.add('animate-slide-up');
                    }
                } else {
                    if (qrOverlay) {
                        clearTimeout(overlayTimeout);
                        qrOverlay.style.display = 'flex';
                        qrOverlay.classList.remove('animate-fade-out');
                        qrOverlay.classList.add('animate-slide-up');
                    }
                    if (bankDetailsBlock) {
                        clearTimeout(bankBlockTimeout);
                        bankDetailsBlock.classList.remove('animate-slide-up');
                        bankDetailsBlock.classList.add('animate-fade-out');
                        bankBlockTimeout = setTimeout(() => { bankDetailsBlock.style.display = 'none'; }, 300);
                    }
                    if (qrHint) {
                        clearTimeout(hintTimeout);
                        qrHint.classList.remove('animate-slide-up');
                        qrHint.classList.add('animate-fade-out');
                        hintTimeout = setTimeout(() => { qrHint.style.display = 'none'; }, 300);
                    }
                }
            });
        }
        
        const btnConfirm = document.getElementById('btn-confirm-deposit');
        if (btnConfirm) {
            btnConfirm.addEventListener('click', async () => {
                const amount = document.getElementById('deposit-amount').value;
                if (!amount || amount < 10000) {
                    alert('Vui lòng nhập số tiền hợp lệ (tối thiểu 10.000đ)!');
                    return;
                }

                const token = localStorage.getItem('ff_token');
                if (!token) {
                    alert('Vui lòng đăng nhập trước khi nạp tiền!');
                    window.location.hash = '#/login';
                    return;
                }

                const originalText = btnConfirm.innerHTML;
                btnConfirm.innerHTML = '<span style="color: #fff;">Đang gửi yêu cầu...</span>';
                btnConfirm.style.pointerEvents = 'none';
                btnConfirm.style.opacity = '0.8';
                
                try {
                    const res = await api.requestDeposit({ amount }, token);
                    if (res.success) {
                        btnConfirm.innerHTML = '<span style="color: #fff;">Đã Gửi Lệnh Nạp</span>';
                        alert(res.message);
                        
                        // Scroll lên chóp để xem thanh thông báo
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        
                        // Highlight thanh thông báo
                        const noticeBar = document.querySelector('.deposit-notice-bar');
                        if (noticeBar) {
                            noticeBar.style.transform = 'scale(1.05)';
                            setTimeout(() => noticeBar.style.transform = 'scale(1)', 300);
                        }
                    } else {
                        btnConfirm.innerHTML = originalText;
                        btnConfirm.style.pointerEvents = 'auto';
                        btnConfirm.style.opacity = '1';
                        alert('Lỗi: ' + res.message);
                    }
                } catch (e) {
                    btnConfirm.innerHTML = originalText;
                    btnConfirm.style.pointerEvents = 'auto';
                    btnConfirm.style.opacity = '1';
                    alert('Lỗi kết nối server!');
                }
            });
        }
    }

    renderCardDeposit() {
        const content = document.getElementById('deposit-content');
        if (!content) return;

        content.innerHTML = `
            <div class="glass-panel animate-slide-up" style="padding: 32px; max-width: 500px; margin: 0 auto;">
                <h3 class="text-heading-md" style="margin-bottom: 24px;">Nạp Thẻ Cào Tự Động (Auto 5s)</h3>
                
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <select id="card-network" class="glass-input" style="width: 100%; padding: 16px;">
                        <option value="VIETTEL">Viettel (Phí 20%)</option>
                        <option value="VINAPHONE">Vinaphone (Phí 20%)</option>
                        <option value="MOBIFONE">Mobifone (Phí 22%)</option>
                    </select>
                    
                    <select id="card-amount" class="glass-input" style="width: 100%; padding: 16px;">
                        <option value="">-- Chọn mệnh giá --</option>
                        <option value="10000">10,000</option>
                        <option value="20000">20,000</option>
                        <option value="50000">50,000</option>
                        <option value="100000">100,000</option>
                        <option value="200000">200,000</option>
                        <option value="500000">500,000</option>
                    </select>

                    <input type="text" id="card-pin" class="glass-input" placeholder="Mã Thẻ (Mã PIN)" style="width: 100%; padding: 16px;">
                    <input type="text" id="card-serial" class="glass-input" placeholder="Số Seri" style="width: 100%; padding: 16px;">
                    
                    <button id="btn-submit-card" class="btn btn-cta btn-shimmer" style="width: 100%; padding: 16px; margin-top: 8px;">Nạp Ngay</button>
                </div>
            </div>
        `;

        const btnSubmit = document.getElementById('btn-submit-card');
        if (btnSubmit) {
            btnSubmit.addEventListener('click', async () => {
                const network = document.getElementById('card-network').value;
                const amount = document.getElementById('card-amount').value;
                const pin = document.getElementById('card-pin').value;
                const serial = document.getElementById('card-serial').value;

                if (!network || !amount || !pin || !serial) {
                    alert('Vui lòng điền đầy đủ thông tin thẻ!');
                    return;
                }

                const token = localStorage.getItem('ff_token');
                if (!token) {
                    alert('Vui lòng đăng nhập trước khi nạp tiền!');
                    window.location.hash = '#/login';
                    return;
                }

                const originalText = btnSubmit.innerHTML;
                btnSubmit.innerHTML = 'Đang gạch thẻ...';
                btnSubmit.style.pointerEvents = 'none';
                btnSubmit.style.opacity = '0.7';

                try {
                    const res = await api.submitCardDeposit({ network, amount: parseInt(amount), pin, serial }, token);
                    if (res.success) {
                        alert(res.message);
                        // Reset form
                        document.getElementById('card-amount').value = '';
                        document.getElementById('card-pin').value = '';
                        document.getElementById('card-serial').value = '';
                        // Notify global state that balance might have changed
                        window.dispatchEvent(new Event('userStateChange'));
                    } else {
                        alert('Lỗi: ' + res.message);
                    }
                } catch (e) {
                    alert('Lỗi kết nối hệ thống gạch thẻ!');
                } finally {
                    btnSubmit.innerHTML = originalText;
                    btnSubmit.style.pointerEvents = 'auto';
                    btnSubmit.style.opacity = '1';
                }
            });
        }
    }

    bindEvents() {
        const tabBank = document.getElementById('tab-bank');
        const tabCard = document.getElementById('tab-card');

        tabBank.addEventListener('click', () => {
            tabBank.classList.add('active');
            tabCard.classList.remove('active');
            this.renderBankDeposit();
        });

        tabCard.addEventListener('click', () => {
            tabCard.classList.add('active');
            tabBank.classList.remove('active');
            // Hủy 3D renderer nếu có
            this.renderCardDeposit();
        });
    }

    init3DCard() {
        const container = document.getElementById('hologram-card-container');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Tạo thẻ (dạng vuông 1:1 cho QR code)
        const geometry = new THREE.BoxGeometry(3, 3, 0.05);
        
        // Material phản quang 3D (Holographic)
        this.cardMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            roughness: 0.1,
            metalness: 0.5,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1
        });

        // Vẽ thẻ
        const cardMesh = new THREE.Mesh(geometry, this.cardMaterial);
        scene.add(cardMesh);

        // Ánh sáng đa chiều để tạo bóng loáng
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);

        const dirLight1 = new THREE.DirectionalLight(0xA78BFA, 2);
        dirLight1.position.set(5, 5, 5);
        scene.add(dirLight1);

        const dirLight2 = new THREE.DirectionalLight(0xF43F5E, 1);
        dirLight2.position.set(-5, -5, 5);
        scene.add(dirLight2);

        // Load Default QR
        this.updateQR(0);

        // Tương tác Tilt Effect
        let targetRotX = 0;
        let targetRotY = 0;

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Normalize từ -1 đến 1
            const nx = (x / rect.width) * 2 - 1;
            const ny = -(y / rect.height) * 2 + 1;

            targetRotY = nx * 0.5;
            targetRotX = -ny * 0.5;
        });

        container.addEventListener('mouseleave', () => {
            targetRotX = 0;
            targetRotY = 0;
        });

        // Vòng lặp
        const animate = () => {
            requestAnimationFrame(animate);
            
            // Xoay thẻ mượt theo chuột
            cardMesh.rotation.y += (targetRotY - cardMesh.rotation.y) * 0.1;
            cardMesh.rotation.x += (targetRotX - cardMesh.rotation.x) * 0.1;

            renderer.render(scene, camera);
        };
        animate();
    }

    updateQR(amount) {
        if (!this.cardMaterial || !this.bankInfo) return;

        // Xây dựng URL VietQR động
        let qrUrl = this.bankInfo.defaultQr; // Fallback
        
        if (amount > 0) {
            const userStr = localStorage.getItem('ff_user');
            const userId = userStr ? JSON.parse(userStr).id.substring(0, 8) : 'GUEST';
            const addInfo = encodeURIComponent(`NAPTIEN ${userId}`);
            const accountName = encodeURIComponent(this.bankInfo.accountName);
            qrUrl = `https://img.vietqr.io/image/${this.bankInfo.bankId}-${this.bankInfo.accountNo}-qr_only.png?amount=${amount}&addInfo=${addInfo}&accountName=${accountName}`;
        }

        // Tạo loader map URL vào texture
        const textureLoader = new THREE.TextureLoader();
        
        // Vì cross-origin canvas issue, VietQR có thể bị CORS nếu không set
        textureLoader.setCrossOrigin('anonymous');
        
        textureLoader.load(qrUrl, (texture) => {
            // Chỉnh lại map
            texture.colorSpace = THREE.SRGBColorSpace;
            
            // Gán texture cho mặt trước
            this.cardMaterial.map = texture;
            this.cardMaterial.needsUpdate = true;
        }, undefined, (err) => {
            console.error('Lỗi load QR Texture:', err);
            // Nếu lỗi CORS từ VietQR, fallback sử dụng QR tĩnh
            textureLoader.load(this.bankInfo.defaultQr, (tex) => {
                this.cardMaterial.map = tex;
                this.cardMaterial.needsUpdate = true;
            });
        });
    }
}
