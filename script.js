document.addEventListener('DOMContentLoaded', () => {
    const clickSound = document.getElementById('click-sound');

    function playSound() {
        clickSound.currentTime = 0;
        clickSound.play().catch(() => {});
    }

    function goToPage(pageNum) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(`page${pageNum}`).classList.add('active');
        if (pageNum === 3) startHearts();
    }

    // --- HALAMAN 1: LOGIKA MEMORY GAME ---
    const emojis = ['💖', '🐱', '🌹', '🍓', '🎁', '🎀', '🍬', '🍦'];
    let cardData = [...emojis, ...emojis];
    let flippedCards = [];
    let matchedPairs = 0;

    const gameBoard = document.getElementById('game-board');
    cardData.sort(() => Math.random() - 0.5);

    cardData.forEach(emoji => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.innerHTML = `<div class="card-front">?</div><div class="card-back">${emoji}</div>`;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });

    function flipCard() {
        if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
            playSound();
            this.classList.add('flipped');
            flippedCards.push(this);
            if (flippedCards.length === 2) checkMatch();
        }
    }

    function checkMatch() {
        const [card1, card2] = flippedCards;
        if (card1.dataset.emoji === card2.dataset.emoji) {
            matchedPairs++;
            flippedCards = [];
            if (matchedPairs === emojis.length) setTimeout(() => goToPage(2), 1000);
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
            }, 800);
        }
    }

    // --- HALAMAN 2: TOMBOL KABUR ---
    const btnMau = document.getElementById('btn-mau');
    const btnGa = document.getElementById('btn-ga');

    btnMau.addEventListener('click', () => {
        playSound();
        goToPage(3);
    });

    const runaway = () => {
        const x = Math.random() * (window.innerWidth - btnGa.offsetWidth - 40);
        const y = Math.random() * (window.innerHeight - btnGa.offsetHeight - 40);
        btnGa.style.position = 'fixed';
        btnGa.style.left = `${x}px`;
        btnGa.style.top = `${y}px`;
    };

    btnGa.addEventListener('mouseover', runaway);
    btnGa.addEventListener('touchstart', (e) => {
        e.preventDefault();
        runaway();
    });

    // --- HALAMAN 3: SURAT & HATI ---
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const hint = document.querySelector('.click-hint');

    envelopeWrapper.addEventListener('click', () => {
        playSound();
        envelopeWrapper.classList.toggle('open');
        
        if(envelopeWrapper.classList.contains('open')) {
            hint.innerText = "Yeeeey! I Love You! ❤️";
        } else {
            hint.innerText = "Klik amplopnya dong!";
        }
    });

    function startHearts() {
        const container = document.getElementById('hearts-container');
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 5000);
        }, 300);
    }
});