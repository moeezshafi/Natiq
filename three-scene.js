// ============================================
// Three.js 3D Scene - Advanced 3D Effects
// ============================================

class ThreeScene {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.mouse = { x: 0, y: 0 };
        this.init();
    }

    init() {
        // Create Scene
        this.scene = new THREE.Scene();

        // Create Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 5;

        // Create Renderer
        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);

        // Insert canvas as background
        const canvas = this.renderer.domElement;
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '-1';
        canvas.style.pointerEvents = 'none';
        document.body.insertBefore(canvas, document.body.firstChild);

        // Add Lights
        this.addLights();

        // Add 3D Objects
        this.addGlossySphere();
        this.addTorus();
        this.addCone();
        this.addOctahedron();
        this.addCube();
        this.addParticles();

        // Mouse Movement
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        // Window Resize
        window.addEventListener('resize', () => this.onWindowResize());

        // Start Animation
        this.animate();
    }

    addLights() {
        // Ambient Light
        const ambientLight = new THREE.AmbientLight(0x6366f1, 0.5);
        this.scene.add(ambientLight);

        // Point Light 1 - Purple
        const pointLight1 = new THREE.PointLight(0x8b5cf6, 2, 100);
        pointLight1.position.set(10, 10, 10);
        this.scene.add(pointLight1);

        // Point Light 2 - Blue
        const pointLight2 = new THREE.PointLight(0x6366f1, 2, 100);
        pointLight2.position.set(-10, -10, 10);
        this.scene.add(pointLight2);

        // Point Light 3 - Pink
        const pointLight3 = new THREE.PointLight(0xec4899, 1.5, 100);
        pointLight3.position.set(0, 10, -10);
        this.scene.add(pointLight3);

        // Directional Light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
    }

    addGlossySphere() {
        // Main glossy sphere (like in reference images)
        const geometry = new THREE.SphereGeometry(1.2, 64, 64);
        const material = new THREE.MeshPhysicalMaterial({
            color: 0x4a5568,
            metalness: 1,
            roughness: 0.1,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            reflectivity: 1,
            envMapIntensity: 1
        });

        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(3, 2, 0);
        this.scene.add(sphere);

        this.objects.push({
            mesh: sphere,
            rotationSpeed: { x: 0.001, y: 0.002 },
            floatSpeed: 0.001,
            floatAmount: 0.5
        });
    }

    addTorus() {
        // Torus shape
        const geometry = new THREE.TorusGeometry(0.8, 0.3, 32, 100);
        const material = new THREE.MeshPhysicalMaterial({
            color: 0x8b5cf6,
            metalness: 0.9,
            roughness: 0.2,
            clearcoat: 0.8,
            transparent: true,
            opacity: 0.9
        });

        const torus = new THREE.Mesh(geometry, material);
        torus.position.set(-4, -2, -2);
        torus.rotation.x = Math.PI / 4;
        this.scene.add(torus);

        this.objects.push({
            mesh: torus,
            rotationSpeed: { x: 0.01, y: 0.005, z: 0.003 },
            floatSpeed: 0.0015,
            floatAmount: 0.8
        });
    }

    addCone() {
        // Cone shape
        const geometry = new THREE.ConeGeometry(0.7, 1.5, 32);
        const material = new THREE.MeshPhysicalMaterial({
            color: 0x1a1a3e,
            metalness: 1,
            roughness: 0.15,
            clearcoat: 1
        });

        const cone = new THREE.Mesh(geometry, material);
        cone.position.set(2, -3, -1);
        this.scene.add(cone);

        this.objects.push({
            mesh: cone,
            rotationSpeed: { x: 0, y: 0.01, z: 0.005 },
            floatSpeed: 0.002,
            floatAmount: 0.6
        });
    }

    addOctahedron() {
        // Octahedron
        const geometry = new THREE.OctahedronGeometry(0.6, 0);
        const material = new THREE.MeshPhysicalMaterial({
            color: 0xec4899,
            metalness: 0.8,
            roughness: 0.3,
            transparent: true,
            opacity: 0.85
        });

        const octahedron = new THREE.Mesh(geometry, material);
        octahedron.position.set(-2, 3, -3);
        this.scene.add(octahedron);

        this.objects.push({
            mesh: octahedron,
            rotationSpeed: { x: 0.015, y: 0.01, z: 0.008 },
            floatSpeed: 0.0018,
            floatAmount: 0.7
        });
    }

    addCube() {
        // Wireframe cube
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const edges = new THREE.EdgesGeometry(geometry);
        const material = new THREE.LineBasicMaterial({
            color: 0x6366f1,
            linewidth: 2
        });

        const cube = new THREE.LineSegments(edges, material);
        cube.position.set(-3, 1, 1);
        this.scene.add(cube);

        this.objects.push({
            mesh: cube,
            rotationSpeed: { x: 0.008, y: 0.012, z: 0.005 },
            floatSpeed: 0.0012,
            floatAmount: 0.4
        });
    }

    addParticles() {
        // Particle field (stars)
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCnt = 2000;
        const posArray = new Float32Array(particlesCnt * 3);

        for (let i = 0; i < particlesCnt * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 50;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.02,
            color: 0x8b5cf6,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        this.scene.add(particlesMesh);

        this.objects.push({
            mesh: particlesMesh,
            rotationSpeed: { x: 0, y: 0.0005, z: 0 },
            floatSpeed: 0,
            floatAmount: 0
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const time = Date.now() * 0.001;

        // Animate objects
        this.objects.forEach(obj => {
            // Rotation
            obj.mesh.rotation.x += obj.rotationSpeed.x;
            obj.mesh.rotation.y += obj.rotationSpeed.y;
            if (obj.rotationSpeed.z) {
                obj.mesh.rotation.z += obj.rotationSpeed.z;
            }

            // Float animation
            if (obj.floatSpeed > 0) {
                obj.mesh.position.y += Math.sin(time * obj.floatSpeed) * obj.floatAmount * 0.01;
            }

            // Mouse interaction
            const targetX = this.mouse.x * 0.5;
            const targetY = this.mouse.y * 0.5;

            obj.mesh.rotation.y += (targetX - obj.mesh.rotation.y) * 0.005;
            obj.mesh.rotation.x += (targetY - obj.mesh.rotation.x) * 0.005;
        });

        // Camera movement based on mouse
        this.camera.position.x += (this.mouse.x * 0.5 - this.camera.position.x) * 0.01;
        this.camera.position.y += (this.mouse.y * 0.5 - this.camera.position.y) * 0.01;
        this.camera.lookAt(this.scene.position);

        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

// Initialize when Three.js is loaded
if (typeof THREE !== 'undefined') {
    window.addEventListener('load', () => {
        new ThreeScene();
    });
} else {
    console.log('Three.js not loaded yet, waiting...');
}
