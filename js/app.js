/**
 * AI CARE+ Main Application Logic
 * Handles calling sub-modules and navigation.
 */

const app = {
    state: {
        currentView: 'dashboard',
        modules: {
            companion: null,
            walker: null,
            safety: null
        }
    },

    init: () => {
        console.log('AI CARE+ Initializing...');
        app.setupNavigation();

        // Initialize Modules if they exist (assuming scripts are loaded)
        if (typeof CompanionModule !== 'undefined') app.state.modules.companion = CompanionModule;
        if (typeof WalkerModule !== 'undefined') app.state.modules.walker = WalkerModule;
        if (typeof SafetyModule !== 'undefined') app.state.modules.safety = SafetyModule;

        // Initialize modules
        if (app.state.modules.companion) app.state.modules.companion.init();
        if (app.state.modules.walker) app.state.modules.walker.init();
        if (app.state.modules.safety) app.state.modules.safety.init();
    },

    setupNavigation: () => {
        const navBtns = document.querySelectorAll('.nav-btn');
        navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = btn.getAttribute('data-target');
                app.navigateTo(target);
            });
        });
    },

    navigateTo: (viewId) => {
        // Update State
        app.state.currentView = viewId;

        // Update UI Tabs
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-target') === viewId);
        });

        // Update View Display
        document.querySelectorAll('.view').forEach(view => {
            if (view.id === `${viewId}-view`) {
                view.classList.add('active');
                // Trigger view specific logic if needed
                app.onViewEnter(viewId);
            } else {
                view.classList.remove('active');
                app.onViewLeave(view.id.replace('-view', ''));
            }
        });
    },

    onViewEnter: (viewId) => {
        console.log(`Entered ${viewId}`);
        // Resume specific module logic if paused
        if (viewId === 'walker' && app.state.modules.walker) {
            app.state.modules.walker.startCamera();
        }
    },

    onViewLeave: (viewId) => {
        // Pause resource intensive tasks
        if (viewId === 'walker' && app.state.modules.walker) {
            app.state.modules.walker.stopCamera();
        }
    }
};

// Start App when DOM is ready
document.addEventListener('DOMContentLoaded', app.init);
