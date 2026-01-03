# AI CARE+ 🏥
**AI-Powered Assistive Technology for Elderly Care**

> "Enhancing physical safety, mental well-being, and independent mobility using affordable technology."

AI CARE+ is a mobile-first web application designed to demonstrate how Artificial Intelligence can support elderly individuals in their daily lives.

## 📱 Features

### 1. 🧠 AI Mental Health Companion
- **Supportive Chat**: Engages users in conversation to reduce loneliness.
- **Simulated Sentiment Analysis**: Responds with empathy based on keywords (e.g., "sad", "anxious").
- **Voice Interaction**: Supports speech-to-text for easier accessibility (requires compatible browser).

### 2. 🚶 AI Smart Walking Assistant
- **Visual Safety**: Uses the device camera to monitor the walking path.
- **Obstacle Simulation**: detailed simulation of hazard detection (for prototype demonstration).
- **Audio Alerts**: Provides voice warnings when "obstacles" are detected.

### 3. 🛡️ Safety & Emergency Support
- **One-Tap SOS**: Large, accessible emergency button.
- **Fall Detection Simulation**: Uses device motion sensors to detect sudden movements indicative of a fall.
- **Location Tracking**: Displays real-time GPS coordinates to simulated caregivers.

## 🚀 How to Run

### Option 1: GitHub Pages (Recommended)
This project is ready for GitHub Pages!
1. Fork or upload this repository to GitHub.
2. Go to **Settings** > **Pages**.
3. Select the `main` branch as the source.
4. Your app will be live at `https://<your-username>.github.io/<repo-name>`.

### Option 2: Local Testing
1. Clone the repository.
2. Open `index.html` in your browser.
   - *Note*: Camera and Microphone features require the file to be served via `https://` or `localhost`. Simply opening the file (`file://`) may block these permissions in some browsers.
   - We recommend using the "Live Server" extension in VS Code.

## 🛠️ Technologies
- **HTML5 & CSS3** (Glassmorphism Design)
- **JavaScript (ES6+)**
- **Web APIs**: Geolocation, SpeechSynthesis, SpeechRecognition, getUserMedia, DeviceMotion.

## ⚠️ Prototype Notice
This is a **high-fidelity prototype**.
- **Object Detection** is currently simulated for demonstration reliability.
- **Emergency Calls** do not actually contact emergency services; they trigger a browser alert.

---
*Created for the "Assistive Technology for Human Well-Being" project theme.*
