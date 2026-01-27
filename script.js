// Game state management
const gameState = {
    phase: 'idle', // idle, ready, waiting, react
    startTime: null,
    waitTimeout: null,
    attempts: [],
    scene: null,
    camera: null,
    renderer: null,
    shape: null,
    animationId: null
};

// DOM elements
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
const resultContainer = document.getElementById('result-container');
const statusIndicator = document.getElementById('status-indicator');
const attemptsEl = document.getElementById('attempts');
const averageEl = document.getElementById('average');
const bestEl = document.getElementById('best');

// Three.js setup
function initThreeJS() {
    const container = document.getElementById('canvas-container');
    const canvas = document.getElementById('three-canvas');
    
    // Scene
    gameState.scene = new THREE.Scene();
    gameState.scene.background = new THREE.Color(0x0F172A);

    // Camera
    gameState.camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    gameState.camera.position.z = 5;

    // Renderer
    gameState.renderer = new THREE.WebGLRenderer({ 
        canvas: canvas,
        antialias: true 
    });
    gameState.renderer.setSize(container.clientWidth, container.clientHeight);
    gameState.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    gameState.scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x3B82F6, 1, 100);
    pointLight1.position.set(5, 5, 5);
    gameState.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x10B981, 0.8, 100);
    pointLight2.position.set(-5, -5, 5);
    gameState.scene.add(pointLight2);

    // Create initial shape
    createShape('idle');

    // Handle resize
    window.addEventListener('resize', onWindowResize);

    // Start animation loop
    animate();
}

function createShape(phase) {
    // Remove old shape
    if (gameState.shape) {
        gameState.scene.remove(gameState.shape);
        gameState.shape.geometry.dispose();
        gameState.shape.material.dispose();
    }

    let geometry, material;
    
    switch(phase) {
        case 'idle':
            geometry = new THREE.IcosahedronGeometry(1.5, 0);
            material = new THREE.MeshPhongMaterial({ 
                color: 0x94A3B8,
                shininess: 30,
                flatShading: true
            });
            break;
        case 'ready':
            geometry = new THREE.IcosahedronGeometry(1.5, 0);
            material = new THREE.MeshPhongMaterial({ 
                color: 0x10B981,
                shininess: 50,
                flatShading: true
            });
            break;
        case 'waiting':
            geometry = new THREE.OctahedronGeometry(1.5, 0);
            material = new THREE.MeshPhongMaterial({ 
                color: 0xF59E0B,
                shininess: 60,
                flatShading: true
            });
            break;
        case 'react':
            geometry = new THREE.DodecahedronGeometry(1.5, 0);
            material = new THREE.MeshPhongMaterial({ 
                color: 0x3B82F6,
                shininess: 100,
                flatShading: true,
                emissive: 0x3B82F6,
                emissiveIntensity: 0.3
            });
            break;
    }

    gameState.shape = new THREE.Mesh(geometry, material);
    gameState.scene.add(gameState.shape);
}

function animate() {
    gameState.animationId = requestAnimationFrame(animate);

    if (gameState.shape) {
        switch(gameState.phase) {
            case 'idle':
                gameState.shape.rotation.x += 0.005;
                gameState.shape.rotation.y += 0.005;
                break;
            case 'ready':
                gameState.shape.rotation.x += 0.01;
                gameState.shape.rotation.y += 0.01;
                break;
            case 'waiting':
                gameState.shape.rotation.x += 0.015;
                gameState.shape.rotation.y += 0.015;
                gameState.shape.rotation.z += 0.01;
                break;
            case 'react':
                gameState.shape.rotation.x += 0.05;
                gameState.shape.rotation.y += 0.05;
                gameState.shape.rotation.z += 0.03;
                // Pulsing scale
                const scale = 1 + Math.sin(Date.now() * 0.005) * 0.1;
                gameState.shape.scale.set(scale, scale, scale);
                break;
        }
    }

    gameState.renderer.render(gameState.scene, gameState.camera);
}

function onWindowResize() {
    const container = document.getElementById('canvas-container');
    gameState.camera.aspect = container.clientWidth / container.clientHeight;
    gameState.camera.updateProjectionMatrix();
    gameState.renderer.setSize(container.clientWidth, container.clientHeight);
}

// Game logic
function updateStatus(phase, text) {
    gameState.phase = phase;
    statusIndicator.textContent = text;
    statusIndicator.className = 'status-indicator status-' + phase;
    createShape(phase);
}

function startGame() {
    if (gameState.phase !== 'idle') return;

    resultContainer.innerHTML = '';
    updateStatus('ready', 'Get Ready...');
    startBtn.disabled = true;
    stopBtn.disabled = false;

    setTimeout(() => {
        if (gameState.phase !== 'ready') return;
        
        updateStatus('waiting', 'Wait for it...');
        
        const delay = Math.random() * 4000 + 1000; // 1-5 seconds
        
        gameState.waitTimeout = setTimeout(() => {
            if (gameState.phase !== 'waiting') return;
            
            updateStatus('react', 'CLICK NOW!');
            gameState.startTime = performance.now();
        }, delay);
    }, 500);
}

function stopGame() {
    if (gameState.phase === 'waiting') {
        // False start
        clearTimeout(gameState.waitTimeout);
        gameState.waitTimeout = null;
        
        resultContainer.innerHTML = `
            <div class="error-display">
                ⚠️ False Start! Wait for the shape to turn blue.
            </div>
        `;
        
        resetGameState();
        return;
    }

    if (gameState.phase !== 'react') return;

    const reactionTime = performance.now() - gameState.startTime;
    gameState.attempts.push(reactionTime);

    resultContainer.innerHTML = `
        <div class="result-display">
            <div class="result-time">${reactionTime.toFixed(0)}ms</div>
            <div class="result-label">Reaction Time</div>
        </div>
    `;

    updateStatistics();
    resetGameState();
}

function resetGameState() {
    clearTimeout(gameState.waitTimeout);
    gameState.waitTimeout = null;
    gameState.startTime = null;
    
    updateStatus('idle', 'Ready to Start');
    startBtn.disabled = false;
    stopBtn.disabled = true;
}

function updateStatistics() {
    attemptsEl.textContent = gameState.attempts.length;

    if (gameState.attempts.length > 0) {
        const avg = gameState.attempts.reduce((a, b) => a + b, 0) / gameState.attempts.length;
        averageEl.textContent = avg.toFixed(0) + 'ms';

        const best = Math.min(...gameState.attempts);
        bestEl.textContent = best.toFixed(0) + 'ms';
    } else {
        averageEl.textContent = '—';
        bestEl.textContent = '—';
    }
}

function resetStats() {
    if (gameState.phase !== 'idle') {
        resetGameState();
    }
    
    gameState.attempts = [];
    resultContainer.innerHTML = '';
    updateStatistics();
}

// Event listeners
startBtn.addEventListener('click', startGame);
stopBtn.addEventListener('click', stopGame);
resetBtn.addEventListener('click', resetStats);

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (gameState.phase === 'idle') {
            startGame();
        } else if (gameState.phase === 'waiting' || gameState.phase === 'react') {
            stopGame();
        }
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (gameState.animationId) {
        cancelAnimationFrame(gameState.animationId);
    }
    if (gameState.renderer) {
        gameState.renderer.dispose();
    }
});

// Initialize
initThreeJS();
