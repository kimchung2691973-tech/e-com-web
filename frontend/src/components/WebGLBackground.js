import * as THREE from '/three.js-master/three.js-master/build/three.module.js';

let scene, camera, renderer, particles;
let animationFrameId;
const count = 1500; // Số lượng hạt

export function init3DBackground(canvasContainerId) {
    const container = document.getElementById(canvasContainerId);
    if (!container) {
        console.error(`Không tìm thấy container với ID: ${canvasContainerId}`);
        return;
    }

    // Khởi tạo Scene
    scene = new THREE.Scene();
    
    // Khởi tạo Camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 100;

    // Khởi tạo Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Tối ưu hiệu năng trên màn hình retina
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Đảm bảo canvas chiếm toàn màn hình và nằm dưới cùng
    renderer.domElement.style.position = 'fixed';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.zIndex = '-10';
    renderer.domElement.style.pointerEvents = 'none';
    
    container.appendChild(renderer.domElement);

    // Tạo các hạt 3D
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count);

    for (let i = 0; i < count * 3; i += 3) {
        // Phân bổ hạt ngẫu nhiên trong không gian
        positions[i] = (Math.random() - 0.5) * 250; // X
        positions[i + 1] = (Math.random() - 0.5) * 250; // Y
        positions[i + 2] = (Math.random() - 0.5) * 150; // Z
        randoms[i/3] = Math.random();
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Shader tùy biến cho hiệu ứng hạt mịn màng, phát sáng khói mờ
    const material = new THREE.PointsMaterial({
        color: 0x818CF8, // Màu tím oải hương nhẹ
        size: 0.8,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Xử lý resize trình duyệt
    window.addEventListener('resize', onWindowResize, false);

    // Bắt đầu vòng lặp animation
    animate();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    animationFrameId = requestAnimationFrame(animate);
    
    // Tạo chuyển động sóng ngẫu nhiên (Liquid flow effect)
    const positions = particles.geometry.attributes.position.array;
    const time = Date.now() * 0.001; // Thời gian trôi qua

    for (let i = 0; i < count; i++) {
        const ix = i * 3;
        // Tạo dao động trục Y và X nhẹ tạo cảm giác bồng bềnh
        positions[ix + 1] += Math.sin(time + positions[ix] * 0.05) * 0.02; 
        positions[ix] += Math.cos(time + positions[ix + 1] * 0.05) * 0.01;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    // Xoay toàn bộ khối hạt từ từ
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0002;

    renderer.render(scene, camera);
}

// Hàm dọn dẹp nếu cần chuyển trang trên SPA thật sự
export function destroy3DBackground() {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    if (renderer) {
        renderer.dispose();
    }
    if (particles) {
        particles.geometry.dispose();
        particles.material.dispose();
    }
    window.removeEventListener('resize', onWindowResize);
}
