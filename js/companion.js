/**
 * AI CARE+ Mental Health Companion Module
 * Handles chat logic, simple sentiment analysis simulation, and speech interaction.
 */

const CompanionModule = {
    chatHistory: [],
    isListening: false,
    recognition: null,

    init: () => {
        console.log('Companion Module Initialized');
        CompanionModule.renderUI();
        CompanionModule.setupSpeechRecognition();

        // Initial Greeting
        setTimeout(() => {
            CompanionModule.addMessage("Hello! I'm your AI Companion. How are you feeling today?", 'ai');
        }, 800);
    },

    renderUI: () => {
        const view = document.getElementById('companion-view');
        view.innerHTML = `
            <div class="glass-card" style="margin-bottom: 20px; padding: 15px;">
                <h2 style="margin: 0; font-size: 1.2rem;">AI Companion <i class="ph-fill ph-heart fs-5 text-danger"></i></h2>
                <p style="margin: 0; font-size: 0.8rem; color: var(--text-muted);">Always here to listen and support.</p>
            </div>
            
            <div id="chat-container" class="chat-container">
                <!-- Messages will appear here -->
            </div>

            <div class="chat-controls">
                <input type="text" id="chat-input" class="chat-input" placeholder="Type or speak...">
                <button class="voice-btn" id="voice-btn" aria-label="Voice Input">
                    <i class="ph ph-microphone"></i>
                </button>
                <button class="chat-btn" id="send-btn" aria-label="Send Message">
                    <i class="ph ph-paper-plane-right"></i>
                </button>
            </div>
        `;

        // Event Listeners
        document.getElementById('send-btn').addEventListener('click', CompanionModule.handleSend);
        document.getElementById('voice-btn').addEventListener('click', CompanionModule.toggleVoice);
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') CompanionModule.handleSend();
        });
    },

    handleSend: () => {
        const input = document.getElementById('chat-input');
        const text = input.value.trim();
        if (!text) return;

        // User Message
        CompanionModule.addMessage(text, 'user');
        input.value = '';

        // Simulate AI Processing & Reply
        CompanionModule.showTypingIndicator();
        setTimeout(() => {
            CompanionModule.generateResponse(text);
        }, 1500);
    },

    addMessage: (text, sender) => {
        const container = document.getElementById('chat-container');
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${sender}`;
        msgDiv.innerText = text;
        container.appendChild(msgDiv);
        container.scrollTop = container.scrollHeight;

        // Speech Synthesis for AI
        if (sender === 'ai') CompanionModule.speak(text);
    },

    showTypingIndicator: () => {
        // Optional: Could add a temporary typing bubble
    },

    generateResponse: (userText) => {
        const lowerText = userText.toLowerCase();
        let response = "I'm listening. Tell me more.";

        // Simple Rule-based Logic / Simulated Sentiment Analysis
        if (lowerText.includes('sad') || lowerText.includes('lonely') || lowerText.includes('depressed')) {
            response = "I'm sorry to hear that you're feeling this way. Remember, you are not alone. I'm here for you. Would you like to try a quick breathing exercise?";
        } else if (lowerText.includes('happy') || lowerText.includes('good') || lowerText.includes('great')) {
            response = "That's wonderful! I love hearing positive news. What made your day so special?";
        } else if (lowerText.includes('anxious') || lowerText.includes('worried') || lowerText.includes('stress')) {
            response = "It sounds like you're under some stress. Let's take a deep breath together. Inhale... Exhale... Everything will be okay.";
        } else if (lowerText.includes('hello') || lowerText.includes('hi')) {
            response = "Hello there! How can I help you today?";
        } else if (lowerText.includes('thank')) {
            response = "You're very welcome! I'm happy to help.";
        }

        CompanionModule.addMessage(response, 'ai');
    },

    setupSpeechRecognition: () => {
        if ('webkitSpeechRecognition' in window) {
            CompanionModule.recognition = new webkitSpeechRecognition();
            CompanionModule.recognition.continuous = false;
            CompanionModule.recognition.interimResults = false;
            CompanionModule.recognition.lang = 'en-US';

            CompanionModule.recognition.onstart = () => {
                CompanionModule.isListening = true;
                const btn = document.getElementById('voice-btn');
                if (btn) btn.classList.add('listening');
            };

            CompanionModule.recognition.onend = () => {
                CompanionModule.isListening = false;
                const btn = document.getElementById('voice-btn');
                if (btn) btn.classList.remove('listening');
            };

            CompanionModule.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('chat-input').value = transcript;
                CompanionModule.handleSend();
            };

            CompanionModule.recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                CompanionModule.isListening = false;
                const btn = document.getElementById('voice-btn');
                if (btn) btn.classList.remove('listening');
            };

        } else {
            console.log('Speech Recognition Not Supported');
            const btn = document.getElementById('voice-btn');
            if (btn) btn.style.display = 'none';
        }
    },

    toggleVoice: () => {
        if (!CompanionModule.recognition) return;

        if (CompanionModule.isListening) {
            CompanionModule.recognition.stop();
        } else {
            CompanionModule.recognition.start();
        }
    },

    speak: (text) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            // Optional: choose a specific voice if available
            window.speechSynthesis.speak(utterance);
        }
    }
};
