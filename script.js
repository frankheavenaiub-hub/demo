document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Navigation Logic (Switching Screens)
    const navButtons = document.querySelectorAll('.nav-btn[data-target]');
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find the screen we are currently on
            const currentScreen = e.target.closest('.screen');
            // Find the target screen ID from the button's data attribute
            const targetScreenId = e.target.getAttribute('data-target');
            const targetScreen = document.getElementById(targetScreenId);
            
            if (currentScreen && targetScreen) {
                // Fade out current screen
                currentScreen.classList.remove('active');
                currentScreen.classList.add('hidden');
                
                // Slight delay before fading in the next screen for a cinematic feel
                setTimeout(() => {
                    targetScreen.classList.remove('hidden');
                    targetScreen.classList.add('active');
                }, 400); 
            }
        });
    });

    // 2. The "No" Button Trick Logic
    const noBtn = document.getElementById('no-btn');
    if (noBtn) {
        noBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("Sorry you dont have that option!!");
        });
    }

});