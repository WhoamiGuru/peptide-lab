import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';

// 3D-просмотр модели флакона (.glb) на странице «Подробнее»
export class PeptideViewerComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return (
            `
            <div class="viewer">
                <div id="viewer-canvas" class="viewer__canvas"></div>
                <p id="viewer-status" class="viewer__status">Загрузка 3D-модели…</p>
            </div>
            `
        );
    }

    render(modelUrl = 'models/peptide-vial.glb') {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const container = document.getElementById('viewer-canvas');
        const status = document.getElementById('viewer-status');
        const width = container.clientWidth || 420;
        const height = 340;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.set(0, 1.4, 4.6);

        const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        container.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 1.1));
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
        keyLight.position.set(3, 5, 4);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0x6fa3ff, 1.4);
        rimLight.position.set(-4, 2, -3);
        scene.add(rimLight);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(0, 1, 0);
        controls.enableDamping = true;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 2.5;
        controls.minDistance = 2.5;
        controls.maxDistance = 9;
        controls.update();

        new GLTFLoader().load(
            modelUrl,
            (gltf) => {
                const model = gltf.scene;
                // ставим модель основанием на «пол» и центрируем по горизонтали
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                model.position.x -= center.x;
                model.position.z -= center.z;
                model.position.y -= box.min.y;
                scene.add(model);
                status.textContent = 'Потяните мышью, чтобы повернуть; колесо — приблизить.';
            },
            undefined,
            () => {
                status.textContent = 'Не удалось загрузить модель (запустите проект через сервер).';
            }
        );

        // рисуем, пока canvas находится на странице; при уходе со страницы освобождаем ресурсы
        const animate = () => {
            if (!renderer.domElement.isConnected) {
                controls.dispose();
                renderer.dispose();
                return;
            }
            controls.update();
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };
        animate();
    }
}
