import * as THREE from '/three.js-master/three.js-master/build/three.module.js';

// Các hàm tiện ích hỗ trợ chung cho Three.js
export const ThreeHelper = {
    // Hàm khởi tạo cơ bản (có thể dùng tái sử dụng cho các component khác)
    createBaseScene: () => {
        const scene = new THREE.Scene();
        return scene;
    },

    createPerspectiveCamera: (fov = 75, aspect = window.innerWidth / window.innerHeight, near = 0.1, far = 1000) => {
        return new THREE.PerspectiveCamera(fov, aspect, near, far);
    },

    createRenderer: (options = { antialias: true, alpha: true }) => {
        const renderer = new THREE.WebGLRenderer(options);
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        return renderer;
    }
};
