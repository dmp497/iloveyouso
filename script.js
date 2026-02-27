document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('introScreen');
    const mainWrapper = document.getElementById('mainWrapper');

    // Intro Sequence (3 seconds fade out)
    setTimeout(() => {
        introScreen.style.opacity = '0';
        setTimeout(() => {
            introScreen.style.display = 'none';
            mainWrapper.classList.remove('hidden');
        }, 1000); // Wait for opacity transition
    }, 3000);

    const giftBox = document.getElementById('giftBox');
    const messageCard = document.getElementById('messageCard');
    const instructionText = document.getElementById('instructionText');
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const successScreen = document.getElementById('successScreen');
    const heartsContainer = document.getElementById('heartsContainer');

    // Box logic
    giftBox.addEventListener('click', () => {
        giftBox.classList.add('open');
        instructionText.style.opacity = '0';

        confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#4CAF50', '#8BC34A', '#CDDC39', '#FFC107', '#FFF']
        });

        setTimeout(() => {
            messageCard.classList.add('show');
        }, 700);
    });

    // Fun "No" logic that gradually turns to Yes
    const noTexts = [
        "Are you sure? 🧐",
        "Think again! 🥺",
        "Don't do it 😠",
        "I won't let you say No! 😭🍦",
        "You have to say Yes!! 😤",
        "Clicking that is a crime! 🚓",
        "You're breaking my heart 💔",
        "Please? 🥺🥺",
        "I'm begging you 😭",
        "I have ice cream! 🍨",
        "More ice cream? 🍧🍨🍦",
        "You're so stubborn! 🍨",
        "Just say Yes already 😇",
        "Okay, one last chance 🥺",
        "I give up 🥲... Just kidding! 😈",
        "You can't catch me! 🏃‍♂️💨",
        "Still trying? 😂",
        "Just give up and say YES! 🙄"
    ];
    let noEscapeCount = 0;

    const dodgeCursor = (e) => {
        if (!messageCard.classList.contains('show')) return;

        if (noEscapeCount < noTexts.length) {
            noBtn.innerText = noTexts[noEscapeCount];
            noEscapeCount++;

            // Move the button to document.body on first dodge to escape the card's CSS transform context!
            if (noBtn.parentElement !== document.body) {
                const rect = noBtn.getBoundingClientRect();
                document.body.appendChild(noBtn);
                noBtn.style.position = 'fixed';
                noBtn.style.left = rect.left + 'px';
                noBtn.style.top = rect.top + 'px';
                noBtn.style.margin = '0';

                // Force browser to recalculate layout so the transition works from the current position
                noBtn.offsetHeight;
            }

            // Move it around but stay visible
            // Subtract extra margin to avoid scrollbars
            const padding = 50;
            const maxX = window.innerWidth - noBtn.offsetWidth - padding;
            const maxY = window.innerHeight - noBtn.offsetHeight - padding;
            const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
            const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
        } else {
            // Give up and make it a Yes button
            noBtn.innerText = "Fine, YES! 💖🍦";
            noBtn.classList.remove('no-btn');
            noBtn.classList.add('yes-btn');
            noBtn.removeEventListener('mouseover', dodgeCursor);
            noBtn.removeEventListener('touchstart', dodgeCursor);
            noBtn.addEventListener('click', triggerYesSequence);
        }
    };

    noBtn.addEventListener('mouseover', dodgeCursor);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        dodgeCursor();
    });
    // In case they manage to click it early
    noBtn.addEventListener('click', (e) => {
        if (noEscapeCount < noTexts.length) {
            dodgeCursor();
        } else {
            triggerYesSequence();
        }
    });

    yesBtn.addEventListener('click', triggerYesSequence);

    // Yes logic
    function triggerYesSequence() {
        messageCard.classList.remove('show');
        noBtn.style.display = 'none'; // hide the wandering button just in case

        var count = 300;
        var defaults = { origin: { y: 0.7 } };

        const dinoColors = ['#4CAF50', '#8BC34A', '#CDDC39', '#FFC107', '#FFF'];

        function fire(particleRatio, opts) {
            confetti({
                ...defaults, ...opts,
                particleCount: Math.floor(count * particleRatio),
                colors: dinoColors
            });
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });

        setTimeout(() => {
            successScreen.classList.add('show');
            createFloatingItems();
        }, 500);
    }

    function createFloatingItems() {
        const items = ['🦕', '🐊', '🦖', '🌴', '🌿', '✨', '🥰', '💖'];

        setInterval(() => {
            const item = document.createElement('div');
            item.classList.add('floating-item');
            item.innerText = items[Math.floor(Math.random() * items.length)];

            item.style.left = Math.random() * 100 + 'vw';
            item.style.animationDuration = (Math.random() * 3 + 3) + 's';
            item.style.fontSize = (Math.random() * 2 + 1) + 'rem';

            heartsContainer.appendChild(item);

            setTimeout(() => {
                item.remove();
            }, 6000);
        }, 200);
    }
});
