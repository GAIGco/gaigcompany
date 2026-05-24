// GAIG Command Center Hologram Controller

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Dynamic HUD & Time Counters
    // ----------------------------------------------------
    const epochDisplay = document.getElementById('epoch-display');
    const systemTime = document.getElementById('system-time');
    const coordDisplay = document.getElementById('coord-display');
    const termText = document.getElementById('term-text-dynamic');
    const rotSpeedVal = document.getElementById('rot-speed-val');

    // Update Epoch
    setInterval(() => {
        const epoch = Math.floor(Date.now() / 1000);
        if (epochDisplay) epochDisplay.textContent = epoch;
    }, 1000);

    // Update System Time
    function updateSysTime() {
        const now = new Date();
        const hrs = String(now.getHours()).padStart(2, '0');
        const mins = String(now.getMinutes()).padStart(2, '0');
        const secs = String(now.getSeconds()).padStart(2, '0');
        if (systemTime) systemTime.textContent = `SYS_TIME: ${hrs}:${mins}:${secs}`;
    }
    updateSysTime();
    setInterval(updateSysTime, 1000);

    // Terminal typing emulator
    const terminalLogs = [
        "connecting to quantum node cluster...",
        "status: secure handshake established.",
        "resolving human intent parameters...",
        "cognitive vector mapped (99.8% confidence).",
        "synthesizing G-Cube holographic projection...",
        "compiling geometric circuit layout...",
        "system state: nominal. waiting for operator command...",
        "telemetry stream active.",
        "monitoring incoming guidance nodes..."
    ];

    let logIndex = 0;
    let charIndex = 0;
    let typingSpeed = 35;
    let delayBetweenLogs = 4000;

    function typeLog() {
        if (charIndex < terminalLogs[logIndex].length) {
            termText.textContent = terminalLogs[logIndex].substring(0, charIndex + 1);
            charIndex++;
            setTimeout(typeLog, typingSpeed);
        } else {
            setTimeout(nextLog, delayBetweenLogs);
        }
    }

    function nextLog() {
        charIndex = 0;
        logIndex = (logIndex + 1) % terminalLogs.length;
        typeLog();
    }
    setTimeout(typeLog, 1500);

    // ----------------------------------------------------
    // 2. Three.js 3D Hologram Setup
    // ----------------------------------------------------
    const container = document.getElementById('canvas-wrap');
    const canvas = document.getElementById('hologram-canvas');

    if (!container || !canvas) return;

    // Render dimensions
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030307, 0.05);

    // Camera setup - looking isometric-like
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);

    // ----------------------------------------------------
    // 3. Custom G-Cube & Node Architecture
    // ----------------------------------------------------
    // We will build a complex 3D holographic structure (nested isometric shapes)
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Materials
    const cyanLineMat = new THREE.LineBasicMaterial({
        color: 0x00F0FF,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending
    });

    const cyanGlowLineMat = new THREE.LineBasicMaterial({
        color: 0x00A0FF,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending
    });

    // 1. Create Outer Box Geometry (representing wireframe G-Cube)
    const outerBoxGeo = new THREE.BoxGeometry(2.4, 2.4, 2.4);
    const outerEdges = new THREE.EdgesGeometry(outerBoxGeo);
    const outerWireframe = new THREE.LineSegments(outerEdges, cyanLineMat);
    hologramGroup.add(outerWireframe);

    // 2. Create Inner Box (Nested rotating cube)
    const innerBoxGeo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
    const innerEdges = new THREE.EdgesGeometry(innerBoxGeo);
    const innerWireframe = new THREE.LineSegments(innerEdges, cyanGlowLineMat);
    hologramGroup.add(innerWireframe);

    // 3. Custom Hexagonal prism lines (representing the circuit design of G-Cube)
    // Draw connections between outer and inner vertices
    const connectorGeo = new THREE.BufferGeometry();
    const connectorPositions = [];

    // Box vertices mapping
    const outerVerts = [
        new THREE.Vector3(-1.2, -1.2, -1.2), new THREE.Vector3(1.2, -1.2, -1.2),
        new THREE.Vector3(1.2, 1.2, -1.2), new THREE.Vector3(-1.2, 1.2, -1.2),
        new THREE.Vector3(-1.2, -1.2, 1.2), new THREE.Vector3(1.2, -1.2, 1.2),
        new THREE.Vector3(1.2, 1.2, 1.2), new THREE.Vector3(-1.2, 1.2, 1.2)
    ];

    const innerVerts = [
        new THREE.Vector3(-0.7, -0.7, -0.7), new THREE.Vector3(0.7, -0.7, -0.7),
        new THREE.Vector3(0.7, 0.7, -0.7), new THREE.Vector3(-0.7, 0.7, -0.7),
        new THREE.Vector3(-0.7, -0.7, 0.7), new THREE.Vector3(0.7, -0.7, 0.7),
        new THREE.Vector3(0.7, 0.7, 0.7), new THREE.Vector3(-0.7, 0.7, 0.7)
    ];

    for (let i = 0; i < 8; i++) {
        // Line from outer vertex to inner vertex
        connectorPositions.push(outerVerts[i].x, outerVerts[i].y, outerVerts[i].z);
        connectorPositions.push(innerVerts[i].x, innerVerts[i].y, innerVerts[i].z);
    }

    connectorGeo.setAttribute('position', new THREE.Float32BufferAttribute(connectorPositions, 3));
    const connectors = new THREE.LineSegments(connectorGeo, cyanLineMat);
    hologramGroup.add(connectors);

    // 4. Glowing Nodes (Vertices)
    // Create custom texture for glowing points
    function createGlowTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d');
        
        const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        grad.addColorStop(0, 'rgba(0, 240, 255, 1)');
        grad.addColorStop(0.3, 'rgba(0, 240, 255, 0.8)');
        grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
        
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        
        return new THREE.CanvasTexture(canvas);
    }

    const nodeTexture = createGlowTexture();
    const nodeMaterial = new THREE.PointsMaterial({
        color: 0x00FFFF,
        size: 0.35,
        map: nodeTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    // Add nodes to outer vertices
    const outerNodeGeo = new THREE.BufferGeometry();
    const outerNodePositions = [];
    outerVerts.forEach(v => {
        outerNodePositions.push(v.x, v.y, v.z);
    });
    outerNodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(outerNodePositions, 3));
    const outerNodes = new THREE.Points(outerNodeGeo, nodeMaterial);
    hologramGroup.add(outerNodes);

    // Add nodes to inner vertices
    const innerNodeGeo = new THREE.BufferGeometry();
    const innerNodePositions = [];
    innerVerts.forEach(v => {
        innerNodePositions.push(v.x, v.y, v.z);
    });
    innerNodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(innerNodePositions, 3));
    const innerNodes = new THREE.Points(innerNodeGeo, nodeMaterial);
    hologramGroup.add(innerNodes);

    // 5. Central glowing core
    const coreGeo = new THREE.SphereGeometry(0.3, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({
        color: 0x00F0FF,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    hologramGroup.add(coreMesh);

    // ----------------------------------------------------
    // 4. Converging Particles (Guidance Nodes)
    // ----------------------------------------------------
    const particleCount = 450;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    
    // Store particle telemetry (original position and direction)
    const particleData = [];

    for (let i = 0; i < particleCount; i++) {
        // Distribute particles in a spherical shell around the cube
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const radius = 4.0 + Math.random() * 6.0; // Radius between 4 and 10

        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);

        particlePositions[i * 3] = x;
        particlePositions[i * 3 + 1] = y;
        particlePositions[i * 3 + 2] = z;

        particleSpeeds[i] = 0.015 + Math.random() * 0.025;

        particleData.push({
            x: x,
            y: y,
            z: z,
            speed: 0.01 + Math.random() * 0.02,
            noiseScale: 0.1 + Math.random() * 0.2,
            noiseSpeed: 0.5 + Math.random() * 1.5,
            seed: Math.random() * 100
        });
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Custom particles style
    const particleMat = new THREE.PointsMaterial({
        color: 0x00F0FF,
        size: 0.12,
        map: nodeTexture,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMat);
    scene.add(particleSystem);

    // ----------------------------------------------------
    // 5. Interactivity & Parallax
    // ----------------------------------------------------
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    window.addEventListener('mousemove', (event) => {
        // Normalized device coords
        mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;

        // Update HUD display coordinates
        if (coordDisplay) {
            const formattedX = mouse.targetX.toFixed(2);
            const formattedY = mouse.targetY.toFixed(2);
            coordDisplay.textContent = `X: ${formattedX} Y: ${formattedY}`;
        }
    });

    // ----------------------------------------------------
    // 6. Animation Loop
    // ----------------------------------------------------
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        // Smooth mouse interpolations for parallax
        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;

        // Rotate Hologram Group
        hologramGroup.rotation.y = elapsedTime * 0.18;
        hologramGroup.rotation.x = elapsedTime * 0.08;
        hologramGroup.rotation.z = Math.sin(elapsedTime * 0.05) * 0.1;

        // Oscillate inner wireframe slightly
        innerWireframe.rotation.y = -elapsedTime * 0.28;
        innerWireframe.rotation.x = -elapsedTime * 0.12;

        // Hologram group subtle mouse pivot
        hologramGroup.position.x = mouse.x * 0.6;
        hologramGroup.position.y = mouse.y * 0.6;

        // Animate particles (Converging Nodes)
        const positions = particleSystem.geometry.attributes.position.array;

        for (let i = 0; i < particleCount; i++) {
            let px = positions[i * 3];
            let py = positions[i * 3 + 1];
            let pz = positions[i * 3 + 2];

            const pData = particleData[i];

            // Distance to origin (center)
            const currentDist = Math.sqrt(px*px + py*py + pz*pz);

            if (currentDist < 0.25) {
                // Reset particle to outer shell
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos((Math.random() * 2) - 1);
                const radius = 6.0 + Math.random() * 4.0;

                positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
                positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
                positions[i * 3 + 2] = radius * Math.cos(phi);
            } else {
                // Move towards center
                // Add minor noise spiral movement
                const noiseX = Math.sin(elapsedTime * pData.noiseSpeed + pData.seed) * pData.noiseScale;
                const noiseY = Math.cos(elapsedTime * pData.noiseSpeed + pData.seed) * pData.noiseScale;
                const noiseZ = Math.sin(elapsedTime * 0.8 * pData.noiseSpeed + pData.seed) * pData.noiseScale;

                positions[i * 3] -= (px / currentDist) * pData.speed + noiseX * 0.02;
                positions[i * 3 + 1] -= (py / currentDist) * pData.speed + noiseY * 0.02;
                positions[i * 3 + 2] -= (pz / currentDist) * pData.speed + noiseZ * 0.02;
            }
        }

        particleSystem.geometry.attributes.position.needsUpdate = true;
        particleSystem.rotation.y = elapsedTime * 0.04;

        // Render scene
        renderer.render(scene, camera);

        // Update telemetry rotation speed display
        if (rotSpeedVal) {
            const currentSpeed = (0.18 + Math.abs(mouse.x * 0.1)).toFixed(3);
            rotSpeedVal.textContent = `${currentSpeed} rad/s`;
        }
    }

    animate();

    // ----------------------------------------------------
    // 7. Responsive Resizing
    // ----------------------------------------------------
    window.addEventListener('resize', () => {
        const newWidth = canvas.clientWidth;
        const newHeight = canvas.clientHeight;

        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(newWidth, newHeight, false);
    });

    // ----------------------------------------------------
    // 8. Custom Interactions - Deploy Button
    // ----------------------------------------------------
    const deployBtn = document.getElementById('cta-deploy-btn');
    if (deployBtn) {
        deployBtn.addEventListener('click', () => {
            // Holographic effect flare
            termText.textContent = "executing deployment sequencer...";
            termText.style.color = '#00F0FF';
            charIndex = terminalLogs[logIndex].length; // skip typing

            // Create temporary flash in core
            let flashCount = 0;
            const coreFlashInterval = setInterval(() => {
                coreMesh.material.opacity = flashCount % 2 === 0 ? 0.9 : 0.35;
                coreMesh.scale.setScalar(flashCount % 2 === 0 ? 2.5 : 1.0);
                flashCount++;
                if (flashCount > 6) {
                    clearInterval(coreFlashInterval);
                    coreMesh.material.opacity = 0.35;
                    coreMesh.scale.setScalar(1.0);
                    termText.textContent = "deployment initialized successfully. nodes synchronized.";
                    termText.style.color = '';
                }
            }, 100);

            // Animate particles rapidly converging
            for (let i = 0; i < particleCount; i++) {
                particleData[i].speed *= 5.0; // speed up
            }

            setTimeout(() => {
                for (let i = 0; i < particleCount; i++) {
                    particleData[i].speed /= 5.0; // restore speed
                }
            }, 2000);
        });
    }

    // ----------------------------------------------------
    // 9. Cyber Card Mouse-Tracking Hover Effect
    // ----------------------------------------------------
    const cyberCards = document.querySelectorAll('.cyber-card');
    cyberCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ----------------------------------------------------
    // 10. Access Console Modal Lead-Capture Controller
    // ----------------------------------------------------
    const accessModal = document.getElementById('access-modal');
    const closeBtn = document.getElementById('close-modal-btn');
    const modalForm = document.getElementById('console-intent-form');
    const submitBtn = document.getElementById('submit-intent-btn');
    const modalCard = document.getElementById('modal-card');
    const navConsoleBtn = document.querySelector('.navbar .btn-secondary');
    const selectEl = document.getElementById('module-select');

    // Function to open modal
    function openModal(preSelectedModule = null) {
        if (!accessModal) return;
        accessModal.classList.add('active');
        
        if (preSelectedModule && selectEl) {
            selectEl.value = preSelectedModule;
        } else if (selectEl) {
            selectEl.value = ""; // Reset selection
        }
    }

    // Function to close modal
    function closeModal() {
        if (!accessModal) return;
        accessModal.classList.remove('active');
        if (modalForm) modalForm.reset();
    }

    // Event listener: Top-Right Nav Button
    if (navConsoleBtn) {
        navConsoleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    }

    // Event listeners: Launch Integration buttons inside cards
    const launchBtns = document.querySelectorAll('.card-action-btn');
    launchBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Determine corresponding MOD value based on parent card ID
            const parentCard = btn.closest('.cyber-card');
            let modVal = null;
            if (parentCard) {
                if (parentCard.id === 'mod-web-app') {
                    modVal = 'MOD_01';
                } else if (parentCard.id === 'mod-automation') {
                    modVal = 'MOD_02';
                } else if (parentCard.id === 'mod-school-tech') {
                    modVal = 'MOD_03';
                }
            }
            openModal(modVal);
        });
    });

    // Event listener: Close button click
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            closeModal();
        });
    }

    // Event listener: Overlay background click
    if (accessModal) {
        accessModal.addEventListener('click', (e) => {
            if (e.target === accessModal) {
                closeModal();
            }
        });
    }

    // Event listener: Form Submit
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!submitBtn || !modalCard) return;

            // Change button text
            const submitTextEl = submitBtn.querySelector('.submit-text') || submitBtn;
            const originalText = submitTextEl.textContent;
            submitTextEl.textContent = '[ TRANSMITTING VECTORS... ]';
            
            // Add flash animation class to modal card
            modalCard.classList.add('form-flash-active');

            // Simulate server submission
            setTimeout(() => {
                // Remove flash and reset button text
                modalCard.classList.remove('form-flash-active');
                submitTextEl.textContent = originalText;

                // Capture form values
                const operatorName = document.getElementById('client-name').value;
                const targetMod = selectEl.options[selectEl.selectedIndex].text;

                // Close modal
                closeModal();

                // Update bottom terminal HUD
                if (termText) {
                    termText.textContent = `[SUCCESS] INTENT MATRIX DEPLOYED BY ${operatorName.toUpperCase()}. TARGET: ${targetMod}. Operator nodes synchronized.`;
                    termText.style.color = '#00F0FF';
                    setTimeout(() => {
                        termText.style.color = '';
                    }, 4000);
                }
            }, 2000);
        });
    }
});
