import * as THREE from '/three.js-master/three.js-master/build/three.module.js';
import { AccountCard } from '../components/AccountCard.js';
import { LiveToast } from '../components/LiveToast.js';
import { api } from '../utils/data.js';

export class HomePage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    async render() {
        if (!this.container) return;

        this.container.innerHTML = `
            <style>
                @keyframes textReveal {
                    0% { clip-path: inset(0 100% 0 0); opacity: 0.5; }
                    100% { clip-path: inset(0 0 0 0); opacity: 1; }
                }
                .animated-title {
                    animation: textReveal 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
                @keyframes slideUpFade {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .hero-content-anim {
                    animation: slideUpFade 1.2s cubic-bezier(0.16, 1, 0.3, 1);
                }
                @keyframes marqueeScroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .marquee-content {
                    animation: marqueeScroll 25s linear infinite;
                    display: flex;
                    width: max-content;
                }
                .marquee-content:hover {
                    animation-play-state: paused;
                }
                @media (max-width: 768px) {
                    .hero-content-anim {
                        padding: 0 16px !important;
                    }
                    #marquee-buyer-container {
                        padding: 10px 8px !important;
                        gap: 20px !important;
                    }
                    .btn-cta {
                        padding: 14px 32px !important;
                    }
                }
            </style>
            <section class="hero-section flex-center" style="min-height: 80vh; position: relative; margin-top: -64px;">
                <!-- Vùng chứa Canvas Three.js cho Rương 3D -->
                <div id="hero-chest-canvas" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1;"></div>
                
                <div class="hero-content hero-content-anim" style="position: relative; z-index: 2; text-align: center; pointer-events: none; width: 100%;">
                    <h2 class="text-heading-xl animated-title" style="margin-bottom: var(--space-md);">Săn ACC VIP<br><span class="text-gradient">Giá Chỉ Bằng Bát Phở</span></h2>
                    <p class="text-body" style="max-width: 600px; margin: 0 auto var(--space-lg) auto;">
                        Trùm bán tài khoản Free Fire mượt mà, uy tín, tự động 100%. Rương báu mở ra đồ VIP, tự động cộng lúa siêu tốc.
                    </p>
                    <div style="pointer-events: auto;">
                        <button class="btn btn-cta btn-shimmer text-heading-md" style="padding: 18px 48px;" onclick="window.location.hash='#/catalog'">Vào Việc Ngay</button>
                    </div>

                    <!-- Thanh chạy ngang (Marquee) Lịch sử mua hàng -->
                    <div style="margin: 32px auto 0 auto; pointer-events: auto; width: 100%; max-width: 600px; background: rgba(0,0,0,0.3); backdrop-filter: blur(10px); border-radius: 40px; border: 1px solid rgba(255,255,255,0.08); overflow: hidden; display: flex; align-items: center; position: relative;">
                        <!-- Mờ hai đầu để text trượt vào tự nhiên -->
                        <div style="position: absolute; left: 0; top: 0; bottom: 0; width: 40px; background: linear-gradient(to right, rgba(20, 20, 25, 1), transparent); z-index: 2; pointer-events: none;"></div>
                        <div style="position: absolute; right: 0; top: 0; bottom: 0; width: 40px; background: linear-gradient(to left, rgba(20, 20, 25, 1), transparent); z-index: 2; pointer-events: none;"></div>
                        
                        <div class="marquee-content" id="marquee-buyer-container" style="gap: 32px; padding: 10px 16px;">
                            <div style="color: var(--text-muted); font-size: 0.85rem;">Đang tải giao dịch...</div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="flex-between" style="margin-bottom: var(--space-xl);">
                    <h3 class="text-heading-lg"><span style="margin-right: 12px;">🔥</span>Hàng Tuyển Nóng Hổi</h3>
                    <a href="#/catalog" style="color: var(--text-muted); font-weight: 500;">Xem tất cả ></a>
                </div>
                
                <div class="grid-4" id="home-account-grid">
                    <div style="color: var(--text-muted); text-align: center; grid-column: 1 / -1; padding: 40px;">Đang tải danh sách tài khoản...</div>
                </div>
            </section>
        `;

        this.init3DChest();

        try {
            const data = await api.getAccounts();
            const grid = document.getElementById('home-account-grid');
            if (grid) {
                if (data.success && data.accounts.length > 0) {
                    let cardsHTML = '';
                    data.accounts.slice(0, 8).forEach(acc => {
                        cardsHTML += AccountCard.generateHTML(acc);
                    });
                    grid.innerHTML = cardsHTML;
                    AccountCard.attachEvents('home-account-grid');
                } else {
                    grid.innerHTML = '<div style="color: var(--text-muted); text-align: center; grid-column: 1 / -1; padding: 40px;">Hiện tại shop đang tạm hết hàng. Quý khách vui lòng quay lại sau!</div>';
                }
            }
        } catch (e) {
            console.error(e);
        }

        // Chạy thông báo live buyers dưới button
        await this.initLiveBuyers();

        // Khởi động FOMO Toast
        const toast = new LiveToast();
        toast.startSimulatedEvents();
    }

    async renderItems() {
        const grid = document.getElementById('shop-items-grid');
        if (!grid) return;

        grid.innerHTML = '<div style="color: white; text-align: center; width: 100%;">Đang tải dữ liệu từ kho...</div>';

        try {
            const data = await api.getAccounts();

            if (data.success && data.accounts.length > 0) {
                grid.innerHTML = ''; // Xóa loading
                data.accounts.forEach((acc, index) => {
                    const imgUrl = `https://source.unsplash.com/random/400x300/?gaming,esports&${index}`; // Random ảnh
                    const cardHTML = `
                        <div class="glass-panel" style="border-radius: 16px; overflow: hidden; position: relative; transition: transform 0.3s;">
                            <!-- Tag Mới -->
                            <div style="position: absolute; top: 12px; left: 12px; background: var(--accent-cta); color: white; padding: 4px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; z-index: 2;">Mới Lên Kệ</div>
                            
                            <!-- Ảnh Sản Phẩm -->
                            <div style="height: 180px; width: 100%; position: relative; overflow: hidden;">
                                <img src="${imgUrl}" alt="${acc.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            </div>
                            
                            <!-- Content -->
                            <div style="padding: 20px;">
                                <h3 class="text-heading-md" style="margin-bottom: 8px; color: white;">${acc.title}</h3>
                                
                                <!-- Meta tags -->
                                <div style="display: flex; gap: 8px; margin-bottom: 16px;">
                                    <span style="background: rgba(167, 139, 250, 0.2); color: var(--accent-secondary); padding: 4px 8px; border-radius: 4px; font-size: 0.75rem;">Siêu Phẩm</span>
                                    <span style="background: rgba(52, 211, 153, 0.2); color: var(--accent-success); padding: 4px 8px; border-radius: 4px; font-size: 0.75rem;">Trắng TT</span>
                                </div>

                                <div style="display: flex; justify-content: space-between; align-items: flex-end;">
                                    <div>
                                        <p class="text-caption text-muted" style="text-decoration: line-through;">${parseInt(acc.price) * 1.5}K</p>
                                        <p class="text-heading-md text-gradient" style="font-size: 1.5rem;">${acc.price}</p>
                                    </div>
                                    <button class="btn btn-primary" onclick="window.location.hash='#/deposit'" style="padding: 10px 20px;">Mua Ngay</button>
                                </div>
                            </div>
                        </div>
                    `;
                    grid.innerHTML += cardHTML;
                });
            } else {
                grid.innerHTML = '<div style="color: white; text-align: center; width: 100%;">Hiện tại shop đang hết hàng! Admin đang nhập thêm.</div>';
            }
        } catch (e) {
            console.error(e);
            grid.innerHTML = '<div style="color: red; text-align: center; width: 100%;">Lỗi kết nối Server!</div>';
        }
    }

    async initLiveBuyers() {
        const container = document.getElementById('marquee-buyer-container');
        if (!container) return;

        try {
            const res = await api.getRecentPurchases();

            if (res.success && res.purchases && res.purchases.length > 0) {
                let itemsHTML = '';
                res.purchases.forEach(p => {
                    const priceFormatted = Number(p.price.toString().replace(/[^0-9]/g, '')).toLocaleString('vi-VN');
                    itemsHTML += `
                        <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
                            <div style="width: 6px; height: 6px; background: var(--accent-success); border-radius: 50%; box-shadow: 0 0 8px var(--accent-success);"></div>
                            <span style="font-size: 0.9rem; color: var(--text-secondary);">
                                <strong style="color: white;">${p.buyerName}</strong> vừa chốt <span style="color: var(--accent-success);">${p.accountTitle} - ${priceFormatted} Lúa</span>
                            </span>
                        </div>
                    `;
                });

                // Nhân đôi để scroll infinite không bị đứt đoạn
                container.innerHTML = itemsHTML + itemsHTML;
                container.style.animation = ''; // Đảm bảo animation chạy bình thường
            } else {
                container.innerHTML = `
                    <div style="display: flex; align-items: center; justify-content: center; width: 100%; gap: 8px; flex-shrink: 0; margin: 0 auto;">
                        <span style="font-size: 0.9rem; color: var(--text-secondary); text-align: center;">
                            Hệ thống vừa được làm mới. Hãy là người mở bát đầu tiên! 🌟
                        </span>
                    </div>
                `;
                container.style.animation = 'none'; // Dừng thanh cuộn nếu không có dữ liệu
                container.style.width = '100%';
                container.style.justifyContent = 'center';
            }
        } catch (e) {
            console.error(e);
        }
    }

    init3DChest() {
        const canvasContainer = document.getElementById('hero-chest-canvas');
        if (!canvasContainer) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 10;
        camera.position.y = 2;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        canvasContainer.appendChild(renderer.domElement);

        const chestGroup = new THREE.Group();

        // --- Materials ---
        const bodyMat = new THREE.MeshPhysicalMaterial({
            color: 0x1A1A24,
            roughness: 0.7,
            metalness: 0.6,
            clearcoat: 0.2
        });
        const trimMat = new THREE.MeshStandardMaterial({
            color: 0xFFD700, // Gold
            roughness: 0.3,
            metalness: 0.8
        });
        const glowMat = new THREE.MeshBasicMaterial({
            color: 0xA78BFA,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending
        });

        // --- 1. Thân Rương ---
        const bodyGeo = new THREE.BoxGeometry(3, 2, 2);
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = -1;
        chestGroup.add(body);

        // Viền vàng thân rương (Trims)
        const trimGeo1 = new THREE.BoxGeometry(3.1, 0.2, 2.1);
        const trim1 = new THREE.Mesh(trimGeo1, trimMat);
        trim1.position.y = -0.1;
        body.add(trim1);

        const trimGeo2 = new THREE.BoxGeometry(3.1, 0.2, 2.1);
        const trim2 = new THREE.Mesh(trimGeo2, trimMat);
        trim2.position.y = -1.9;
        body.add(trim2);

        // Ổ khóa phát sáng ở trước
        const lockGeo = new THREE.BoxGeometry(0.6, 0.8, 0.2);
        const lock = new THREE.Mesh(lockGeo, trimMat);
        lock.position.set(0, 0, 1.05);
        body.add(lock);

        const lockCoreGeo = new THREE.BoxGeometry(0.2, 0.4, 0.25);
        const lockCoreMat = new THREE.MeshBasicMaterial({ color: 0x00FFCC });
        const lockCore = new THREE.Mesh(lockCoreGeo, lockCoreMat);
        lockCore.position.set(0, 0, 1.05);
        body.add(lockCore);

        // --- 2. Nắp Rương (Nắp vòm) ---
        const lidGroup = new THREE.Group();
        lidGroup.position.set(0, 0, -1); // Điểm xoay bản lề nắp

        const lidGeo = new THREE.CylinderGeometry(1, 1, 3, 32, 1, false, 0, Math.PI);
        const lid = new THREE.Mesh(lidGeo, bodyMat);
        lid.rotation.z = Math.PI / 2;
        lid.position.set(0, 0, 1);
        lidGroup.add(lid);

        // Viền nắp
        const lidTrimGeo = new THREE.BoxGeometry(3.1, 0.2, 2.1);
        const lidTrim = new THREE.Mesh(lidTrimGeo, trimMat);
        lidTrim.position.set(0, 0, 1);
        lidGroup.add(lidTrim);

        chestGroup.add(lidGroup);

        // --- 3. Quả cầu năng lượng bên trong ---
        const orbGeo = new THREE.IcosahedronGeometry(0.8, 2);
        const orb = new THREE.Mesh(orbGeo, glowMat);
        orb.position.y = -0.5;
        chestGroup.add(orb);

        // Ánh sáng lõi
        const innerLight = new THREE.PointLight(0xA78BFA, 0, 10);
        innerLight.position.y = -0.5;
        chestGroup.add(innerLight);

        // --- 4. Hạt Particle bay ra khi mở ---
        const particleGeo = new THREE.BufferGeometry();
        const particleCount = 60;
        const posArray = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 2;
        }
        particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particleMat = new THREE.PointsMaterial({
            size: 0.1,
            color: 0x00FFCC,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending
        });
        const particleSystem = new THREE.Points(particleGeo, particleMat);
        particleSystem.position.y = -0.5;
        chestGroup.add(particleSystem);

        scene.add(chestGroup);

        // --- Ánh sáng môi trường ---
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1);
        dirLight.position.set(5, 10, 7);
        scene.add(dirLight);

        const backLight = new THREE.DirectionalLight(0x7C3AED, 2);
        backLight.position.set(-5, 5, -7);
        scene.add(backLight);

        // --- Tương tác chuột ---
        let isHovered = false;
        let targetRotX = 0;
        let targetRotY = 0;

        window.addEventListener('mousemove', (e) => {
            const ndcX = (e.clientX / window.innerWidth) * 2 - 1;
            const ndcY = -(e.clientY / window.innerHeight) * 2 + 1;

            targetRotY = ndcX * 0.5;
            targetRotX = -ndcY * 0.2;

            // Bắt sự kiện hover quanh tâm màn hình
            if (Math.abs(ndcX) < 0.4 && Math.abs(ndcY) < 0.4) {
                isHovered = true;
                document.body.style.cursor = 'pointer';
            } else {
                isHovered = false;
                document.body.style.cursor = 'default';
            }
        });

        // --- Loop Hoạt ảnh ---
        let time = 0;
        const animate = () => {
            if (!document.getElementById('hero-chest-canvas')) return; // Stop nếu đổi trang
            requestAnimationFrame(animate);
            time += 0.015;

            // Rương xoay theo chuột + tự bồng bềnh
            chestGroup.rotation.y += (targetRotY + Math.sin(time) * 0.2 - chestGroup.rotation.y) * 0.05;
            chestGroup.rotation.x += (targetRotX + 0.1 - chestGroup.rotation.x) * 0.05;
            chestGroup.position.y = Math.sin(time * 2) * 0.3;

            // Xoay quả cầu & hạt
            orb.rotation.y += 0.02;
            orb.rotation.x += 0.01;
            particleSystem.rotation.y -= 0.01;

            if (isHovered) {
                // Mở nắp
                lidGroup.rotation.x = THREE.MathUtils.lerp(lidGroup.rotation.x, -1.2, 0.08);
                // Bật sáng
                orb.material.opacity = THREE.MathUtils.lerp(orb.material.opacity, 0.9, 0.1);
                orb.scale.setScalar(1 + Math.sin(time * 15) * 0.15);
                innerLight.intensity = THREE.MathUtils.lerp(innerLight.intensity, 5, 0.1);

                // Hiệu ứng hạt bay lên
                particleSystem.material.opacity = THREE.MathUtils.lerp(particleSystem.material.opacity, 1, 0.1);
                const positions = particleSystem.geometry.attributes.position.array;
                for (let i = 1; i < particleCount * 3; i += 3) {
                    positions[i] += 0.03; // bay lên Y
                    if (positions[i] > 3) {
                        positions[i] = -0.5; // reset xuống dưới
                        positions[i - 1] = (Math.random() - 0.5) * 2; // random X
                        positions[i + 1] = (Math.random() - 0.5) * 2; // random Z
                    }
                }
                particleSystem.geometry.attributes.position.needsUpdate = true;

                // Đổi màu ổ khóa
                lockCore.material.color.setHex(0xA78BFA);
            } else {
                // Đóng nắp & tắt đèn
                lidGroup.rotation.x = THREE.MathUtils.lerp(lidGroup.rotation.x, 0, 0.1);
                orb.material.opacity = THREE.MathUtils.lerp(orb.material.opacity, 0, 0.1);
                innerLight.intensity = THREE.MathUtils.lerp(innerLight.intensity, 0, 0.1);
                particleSystem.material.opacity = THREE.MathUtils.lerp(particleSystem.material.opacity, 0, 0.1);
                lockCore.material.color.setHex(0x00FFCC);
            }

            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            if (!document.getElementById('hero-chest-canvas')) return;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
        });
    }
}
