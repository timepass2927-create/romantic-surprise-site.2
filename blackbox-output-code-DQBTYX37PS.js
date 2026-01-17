document.addEventListener('DOMContentLoaded', () => {
    const nameScreen = document.getElementById('name-screen');
    const mainScreen = document.getElementById('main-screen');
    const nameInput = document.getElementById('name-input');
    const continueBtn = document.getElementById('continue-btn');
    const welcomeMsg = document.getElementById('welcome-msg');
    const options = document.getElementById('options');
    const imageContainer = document.getElementById('image-container');
    const surpriseImage = document.getElementById('surprise-image');
    const revealBtn = document.getElementById('reveal-btn');
    const messageContainer = document.getElementById('message-container');
    const personalMessage = document.getElementById('personal-message');
    const bgMusic = document.getElementById('bg-music');

    let userName = '';

    // Personal messages for each option (customize these!)
    const messages = {
        1: "Dear [Name], every moment with you feels like a dream. You are my everything, and I can't wait to create more memories together. ❤️",
        2: "My love [Name], your smile lights up my world. Thank you for being the most amazing person in my life. Forever yours. 💕",
        3: "[Name], you are the reason I believe in love. Let's cherish every second and build our future hand in hand. 🌹",
        4: "Sweet [Name], your love inspires me every day. I promise to always be by your side, through thick and thin. 😘"
    };

    // Continue button event
    continueBtn.addEventListener('click', () => {
        userName = nameInput.value.trim();
        if (userName) {
            nameScreen.classList.add('hidden');
            mainScreen.classList.remove('hidden');
            welcomeMsg.textContent = `Hello ${userName} ❤️`;
            bgMusic.play();
        } else {
            alert('Please enter your name!');
        }
    });

    // Option button events
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const option = e.target.dataset.option;
            options.classList.add('hidden');
            surpriseImage.src = `image${option}.jpg`;
            imageContainer.classList.remove('hidden');
            revealBtn.classList.remove('hidden');
        });
    });

    // Reveal message button event
    revealBtn.addEventListener('click', () => {
        imageContainer.classList.add('hidden');
        revealBtn.classList.add('hidden');
        const option = surpriseImage.src.split('image')[1].split('.')[0];
        personalMessage.textContent = messages[option].replace('[Name]', userName);
        messageContainer.classList.remove('hidden');
    });
});