// Screen transition logic
function navigateTo(targetScreenId, transitionClass) {
    const activeScreen = document.querySelector('.screen.active');
    const targetScreen = document.getElementById('screen-' + targetScreenId);

    if (!targetScreen || activeScreen === targetScreen) return;

    // Remove active state from current
    activeScreen.classList.remove('active');
    
    // Reset target screen position before showing
    targetScreen.classList.remove('slide-up', 'slide-left', 'slide-right', 'fade');
    targetScreen.classList.add(transitionClass);
    
    // Force DOM reflow so transition applies
    void targetScreen.offsetWidth;

    // Add active to trigger transition
    targetScreen.classList.add('active');

    // Update bottom nav active state if applicable
    const navItems = targetScreen.querySelectorAll('.bottom-nav .nav-item');
    if (navItems.length > 0) {
        navItems.forEach(item => {
            if (item.getAttribute('data-target') === targetScreenId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
}

// Global click handler for bottom navs
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-item')) {
        const target = e.target.getAttribute('data-target');
        const currentActive = e.target.closest('.bottom-nav').querySelector('.active');
        
        // Simple heuristic for slide direction
        let transition = 'fade';
        if (currentActive) {
            const currentTarget = currentActive.getAttribute('data-target');
            if (currentTarget === 'home' && target === 'progress') transition = 'slide-left';
            if (currentTarget === 'progress' && target === 'home') transition = 'slide-right';
        }
        
        navigateTo(target, transition);
    }
});

// Splash screen auto-redirect
setTimeout(() => {
    navigateTo('login', 'fade');
}, 3000);
