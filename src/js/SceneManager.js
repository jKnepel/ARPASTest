import * as THREE from 'three';
import { Cube } from './sceneSubjects/Cube.js';

export class SceneManager {
    constructor(canvas) {
        this.canvas = canvas;
        this.clock = new THREE.Clock();

        this.screenDimensions = {
            width: canvas.width,
            height: canvas.height,
        };

        this.scene = this.buildScene();
        this.renderer = this.buildRenderer(this.screenDimensions);
        this.camera = this.buildCamera(this.screenDimensions);
        this.sceneSubjects = this.createSceneSubjects();

        this.setupCameraFeed();

        this.directionalInput = 'none';
        window.addEventListener('message', (event) => {
            const { action, direction } = event.data;
            if (action === 'directionalInput') {
                this.directionalInput = direction;
            }
        });
    }

    buildScene() {
        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#000");
        return scene;
    }

    buildRenderer({ width, height }) {
        const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
        const DPR = window.devicePixelRatio || 1;
        renderer.setPixelRatio(DPR);
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        return renderer;
    }

    buildCamera({ width, height }) {
        const aspectRatio = width / height;
        const fieldOfView = 60;
        const nearPlane = 0.1;
        const farPlane = 1000;
        const camera = new THREE.PerspectiveCamera(fieldOfView, aspectRatio, nearPlane, farPlane);
        camera.position.set(0, 0, 10);
        return camera;
    }

    createSceneSubjects() {
        return [new Cube(this.scene)];
    }

    async setupCameraFeed() {
        try {
            // Request access to the user's camera
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });

            // Create a video element to hold the camera stream
            const video = document.createElement('video');
            video.srcObject = stream;
            video.play();

            // Create a video texture from the camera feed
            const videoTexture = new THREE.VideoTexture(video);
            videoTexture.colorSpace = THREE.SRGBColorSpace;

            // Set the video as the scene background
            this.scene.background = videoTexture;

        } catch (error) {
            console.error('Error accessing the camera:', error);
        }
    }

    update() {
        const elapsedTime = this.clock.getElapsedTime();
        this.sceneSubjects.forEach((subject) => subject.update(elapsedTime, this.directionalInput));
        this.renderer.render(this.scene, this.camera);
        this.directionalInput = 'none';
    }

    onWindowResize() {
        const { width, height } = this.canvas;
        this.screenDimensions.width = width;
        this.screenDimensions.height = height;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}
