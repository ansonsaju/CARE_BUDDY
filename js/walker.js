/**
 * AI CARE+ Smart Walking Assistant Module
 * Handles camera access, simulated object detection, and audio alerts.
 */

const WalkerModule = {
    stream: null,
    videoEl: null,
    canvasEl: null,
    ctx: null,
    isActive: false,
    alertInterval: null,
    synth: window.speechSynthesis,

    init: () => {
        console.log('Walker Module Initialized');
    },

    startCamera: async () => {
        if (WalkerModule.isActive) return;

        WalkerModule.renderUI();

        WalkerModule.videoEl = document.getElementById('walker-video');
        WalkerModule.canvasEl = document.getElementById('walker-canvas');
        WalkerModule.ctx = WalkerModule.canvasEl.getContext('2d');

        try {
            const constraints = {
                video: {
                    facingMode: 'environment', // Use back camera on mobile
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                }
            };

            WalkerModule.stream = await navigator.mediaDevices.getUserMedia(constraints);
            WalkerModule.videoEl.srcObject = WalkerModule.stream;
            WalkerModule.videoEl.play();
            WalkerModule.isActive = true;

            // Start Simulation Loop
            requestAnimationFrame(WalkerModule.loop);

            // Speak activation
            WalkerModule.speak("Walker Assistant Active. Monitoring environment.");

        } catch (err) {
            console.error('Camera Error:', err);
            const view = document.getElementById('walker-view');
            view.innerHTML = `<div class="glass-card"><h3 class="text-danger">Camera Access Denied</h3><p>Please enable camera permissions to use this feature.</p></div>`;
        }
    },

    stopCamera: () => {
        if (WalkerModule.stream) {
            WalkerModule.stream.getTracks().forEach(track => track.stop());
            WalkerModule.stream = null;
        }
        WalkerModule.isActive = false;
        if (WalkerModule.alertInterval) clearInterval(WalkerModule.alertInterval);
    },

    renderUI: () => {
        const view = document.getElementById('walker-view');
        view.innerHTML = `
            <div class="walker-container">
                <video id="walker-video" playsinline muted></video>
                <canvas id="walker-canvas"></canvas>
                
                <div class="overlay-info top-left">
                    <span class="badge"><i class="ph ph-record-fill" style="color:var(--accent-red)"></i> LIVE</span>
                </div>

                <div class="overlay-info bottom-card glass-card">
                    <h4>Detecting Hazards...</h4>
                    <p id="walker-status">Path looks clear.</p>
                </div>
            </div>
        `;

        // Resize canvas to match video when metadata loads
        const video = document.getElementById('walker-video');
        video.onloadedmetadata = () => {
            const canvas = document.getElementById('walker-canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
        };
    },

    loop: () => {
        if (!WalkerModule.isActive) return;

        // In a real app, we would use TensorFlow.js here.
        // For prototype, we will simulate detection randomly.

        WalkerModule.ctx.drawImage(WalkerModule.videoEl, 0, 0, WalkerModule.canvasEl.width, WalkerModule.canvasEl.height);

        // Simulated Detection Logic (Randomly every few seconds)
        if (Math.random() < 0.01) { // 1% chance per frame (~once every few seconds)
            WalkerModule.simulateDetection("Obstacle Detected");
        }

        requestAnimationFrame(WalkerModule.loop);
    },

    simulateDetection: (msg) => {
        const statusEl = document.getElementById('walker-status');
        if (!statusEl) return;

        // Update UI
        statusEl.innerText = msg;
        statusEl.style.color = 'var(--accent-red)';

        // Draw Box
        const w = WalkerModule.canvasEl.width;
        const h = WalkerModule.canvasEl.height;
        WalkerModule.ctx.strokeStyle = 'red';
        WalkerModule.ctx.lineWidth = 4;
        WalkerModule.ctx.strokeRect(w * 0.3, h * 0.4, w * 0.4, h * 0.4);

        // Audio Alert (Debounced)
        if (!window.speechSynthesis.speaking) {
            WalkerModule.speak("Caution. Obstacle ahead.");
        }

        // Reset UI after delay
        setTimeout(() => {
            if (statusEl) {
                statusEl.innerText = "Path looks clear.";
                statusEl.style.color = 'var(--text-muted)';
            }
        }, 3000);
    },

    speak: (text) => {
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 1.1;
        window.speechSynthesis.speak(u);
    }
};
