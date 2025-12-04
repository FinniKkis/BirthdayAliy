// Loading animation
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1000);
});

// Gallery data
const galleryData = [
    {
        title: "GULNAZ FASHION 2025",
        image: "img/Gul.png",
        audio: "sound/audio_Gul.mp3"
    },
    {
        title: "MILAN LILIYA COLLECTION",
        image: "img/Lil.png",
        audio: "sound/audio_Lil.mp3"
    },
    {
        title: "DIANA CULTURE EDITION",
        image: "img/Din.png",
        audio: "sound/audio_Din.mp3"
    },
    {
        title: "LONDON MAXIM EXCLUSIVE",
        image: "img/Max.png",
        audio: "sound/audio_Max.mp3"
    },
    {
        title: "DARIA BEHIND THE SCENES",
        image: "img/Dash.png",
        audio: "sound/audio_Dash.mp3"
    },
    {
        title: "FUTURE OF FASHION WITH VIKA",
        image: "img/Vik.png",
        audio: "sound/audio_Vik.mp3"
    }
];

// Create gallery items
const gallery = document.getElementById('gallery');
galleryData.forEach((item, index) => {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.dataset.index = index;
    
    galleryItem.innerHTML = `
        <div class="image-container">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
        </div>
        <div class="audio-section">
            <h2 class="audio-title">${item.title}</h2>
            <div class="audio-player">
                <button class="play-btn" data-audio="${item.audio}">
                    ▶
                </button>
                <div class="progress">
                    <div class="progress-fill"></div>
                </div>
                <span class="time">0:00</span>
            </div>
        </div>
    `;
    
    gallery.appendChild(galleryItem);
});

// Smooth scroll animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    observer.observe(item);
});

// Audio player functionality
let currentAudio = null;
let currentButton = null;

document.addEventListener('click', (e) => {
    const btn = e.target.closest('.play-btn');
    if (!btn) return;

    // если жмём по той же кнопке, просто пауза/продолжение
    if (currentButton === btn && currentAudio) {
        if (!currentAudio.paused) {
            currentAudio.pause();
            btn.textContent = '▶';
        } else {
            currentAudio.play();
            btn.textContent = '⏸';
        }
        return;
    }

    // если играло что‑то другое — останавливаем
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        if (currentButton) currentButton.textContent = '▶';
    }

    // берём/создаём аудио для этой кнопки один раз
    if (!btn._audio) {
        btn._audio = new Audio(btn.dataset.audio);
    }
    currentAudio = btn._audio;
    currentButton = btn;

    const player = btn.closest('.audio-player');
    const progress = player.querySelector('.progress');
    const progressFill = player.querySelector('.progress-fill');
    const timeDisplay = player.querySelector('.time');

    currentAudio.ontimeupdate = () => {
        const percent = (currentAudio.currentTime / currentAudio.duration) * 100;
        progressFill.style.width = percent + '%';
        const m = Math.floor(currentAudio.currentTime / 60);
        const s = Math.floor(currentAudio.currentTime % 60).toString().padStart(2, '0');
        timeDisplay.textContent = `${m}:${s}`;
    };

    currentAudio.onended = () => {
        btn.textContent = '▶';
        progressFill.style.width = '0%';
        timeDisplay.textContent = '0:00';
        currentAudio.currentTime = 0;
    };

    currentAudio.play();
    btn.textContent = '⏸';
});

// клик по прогресс‑бару
document.addEventListener('click', (e) => {
    if (!e.target.classList.contains('progress')) return;
    if (!currentAudio) return;

    const rect = e.target.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    currentAudio.currentTime = percent * currentAudio.duration;
});

// Smooth scrolling for nav links (placeholder)
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});