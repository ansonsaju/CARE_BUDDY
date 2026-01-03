/**
 * AI CARE+ Safety Module
 * Handles SOS alerts and Fall Detection simulation.
 */

const SafetyModule = {
    geolocationWatchId: null,
    motionListener: null,
    isMonitoring: false,

    init: () => {
        console.log('Safety Module Initialized');
        SafetyModule.renderUI();
        SafetyModule.startMonitoring();
    },

    renderUI: () => {
        const view = document.getElementById('safety-view');
        view.innerHTML = `
            <div class="glass-card" style="padding: 20px; margin-bottom: 20px;">
                <h2>Emergency Support</h2>
                <p class="text-muted">Press and hold for 3 seconds or tap rapidly to send SOS.</p>
            </div>
            
            <div class="sos-container">
                <div id="sos-btn" class="sos-button">
                    SOS
                    <sub>TAP FOR HELP</sub>
                </div>

                <div class="location-info">
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 5px;">CURRENT LOCATION</div>
                    <div id="loc-status">Fetching location...</div>
                </div>

                <div class="glass-card" style="width: 100%; padding: 15px;">
                    <div id="fall-status" class="fall-status">
                        <i class="ph-fill ph-shield-check"></i> Fall Detection Active
                    </div>
                </div>
            </div>
        `;

        // SOS Button Logic
        const btn = document.getElementById('sos-btn');
        btn.addEventListener('click', () => {
            SafetyModule.triggerSOS("MANUAL_ALERT");
        });
    },

    startMonitoring: () => {
        if (SafetyModule.isMonitoring) return;
        SafetyModule.isMonitoring = true;

        // 1. Get Geolocation
        if ('geolocation' in navigator) {
            SafetyModule.geolocationWatchId = navigator.geolocation.watchPosition(
                (pos) => {
                    const el = document.getElementById('loc-status');
                    if (el) el.innerText = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
                },
                (err) => {
                    console.error('Geo Error', err);
                    const el = document.getElementById('loc-status');
                    if (el) el.innerText = "Location Unavailable";
                }
            );
        }

        // 2. Simulate Fall Detection (DeviceMotion)
        // Note: DeviceMotion usually requires HTTPS on mobile
        if ('ondevicemotion' in window) {
            SafetyModule.motionListener = (event) => {
                const acc = event.accelerationIncludingGravity;
                if (!acc) return;

                const totalAcc = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);

                // Threshold for "Fall" (approx > 2.5g)
                if (totalAcc > 25) {
                    SafetyModule.handlePotentialFall();
                }
            };
            window.addEventListener('devicemotion', SafetyModule.motionListener);
        }

        // Add a "Shake" simulation button for desktop testing if needed, 
        // or just let the user know they can't test fall detection easily on desktop.
        // For prototype purity, we'll assume mobile or ignore.
    },

    handlePotentialFall: () => {
        // Debounce
        console.log('High impact detected!');
        const el = document.getElementById('fall-status');
        if (el) {
            el.innerHTML = '<i class="ph-fill ph-warning"></i> Fall Detected!';
            el.classList.add('active');
        }

        // Trigger SOS after delay if not cancelled
        // For prototype, just show alert
        setTimeout(() => {
            if (confirm("Fall Detected! Call Emergency Contacts?")) {
                SafetyModule.triggerSOS("FALL_DETECTED");
            } else {
                // Reset
                if (el) {
                    el.innerHTML = '<i class="ph-fill ph-shield-check"></i> Fall Detection Active';
                    el.classList.remove('active');
                }
            }
        }, 500);
    },

    triggerSOS: (type) => {
        // Haptic feedback
        if (navigator.vibrate) navigator.vibrate([500, 200, 500]);

        let msg = "Emergency Alert Sent! Caregivers have been notified with your location.";
        if (type === "FALL_DETECTED") msg = "Fall Detected! Emergency help is on the way.";

        alert(msg);

        // Simulating usage
        console.log(`SOS SENT: ${type}`);
    }
};
