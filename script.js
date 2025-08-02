document.addEventListener('DOMContentLoaded', () => {

    const unlockButton = document.getElementById('unlock-button');
    const unlockScreen = document.getElementById('unlock-screen');
    const cards = document.querySelectorAll('#main-content .card');

    // Event listener for the main unlock button
    unlockButton.addEventListener('click', () => {
        // Fade out the unlock screen
        unlockScreen.style.opacity = '0';
        
        // After the fade-out, remove it and show the main content
        setTimeout(() => {
            unlockScreen.style.display = 'none'; // Completely hide it

            // Loop through all the cards and remove the 'hidden' class
            // The CSS animation-delay will make them appear one by one
            cards.forEach(card => {
                card.classList.remove('hidden');
            });

            // Launch confetti!
            launchConfetti();

        }, 500); // 500ms matches the CSS transition duration
    });

});

function launchConfetti() {
    // A more celebratory confetti burst
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}