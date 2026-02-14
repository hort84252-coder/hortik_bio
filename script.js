// --- Элементы ---
const mainBtn = document.getElementById('main-btn');
const socialsContainer = document.getElementById('socials-container');
const bgMusic = document.getElementById('bg-music');
const toast = document.getElementById('toast');

// Звук
const volumeSlider = document.getElementById('volume-slider');
const volumeBtn = document.getElementById('volume-btn');
const volumeIcon = volumeBtn.querySelector('i');

// Модальное окно (Новое)
const aboutBtn = document.getElementById('about-btn');
const modalOverlay = document.getElementById('modal-overlay');
const closeModal = document.getElementById('close-modal');

// Состояние
let musicPlaying = false;
let lastVolume = 0.4; 

bgMusic.volume = lastVolume;
volumeSlider.value = lastVolume;

// --- 1. Открытие соц. сетей ---
mainBtn.addEventListener('click', () => {
    playMusic();
    mainBtn.classList.add('hidden');
    setTimeout(() => {
        mainBtn.style.display = 'none';
        socialsContainer.style.display = 'flex';
        setTimeout(() => {
            socialsContainer.classList.add('active');
        }, 10);
    }, 400);
});

// Запуск музыки
function playMusic() {
    if (!musicPlaying) {
        bgMusic.play().then(() => {
            musicPlaying = true;
            updateVolumeIcon();
        }).catch(e => console.log("Автоплей блок"));
    }
}
document.body.addEventListener('click', () => {
    if (!musicPlaying) {
        bgMusic.play().then(() => { musicPlaying = true; }).catch(() => {});
    }
});

// --- 2. Громкость ---
volumeSlider.addEventListener('input', (e) => {
    const value = e.target.value;
    bgMusic.volume = value;
    if (!musicPlaying && value > 0) playMusic();
    updateVolumeIcon();
});

volumeBtn.addEventListener('click', () => {
    if (bgMusic.volume > 0) {
        lastVolume = bgMusic.volume;
        bgMusic.volume = 0;
        volumeSlider.value = 0;
    } else {
        let newVol = lastVolume > 0 ? lastVolume : 0.3;
        bgMusic.volume = newVol;
        volumeSlider.value = newVol;
        playMusic();
    }
    updateVolumeIcon();
});

function updateVolumeIcon() {
    const vol = bgMusic.volume;
    volumeIcon.className = ''; 
    if (vol === 0) volumeIcon.classList.add('fa-solid', 'fa-volume-xmark');
    else if (vol < 0.5) volumeIcon.classList.add('fa-solid', 'fa-volume-low');
    else volumeIcon.classList.add('fa-solid', 'fa-volume-high');
}

// --- 3. Модальное окно (Новое) ---
aboutBtn.addEventListener('click', () => {
    modalOverlay.classList.add('show');
});

closeModal.addEventListener('click', () => {
    modalOverlay.classList.remove('show');
});

// Закрытие по клику на фон
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('show');
    }
});

// --- 4. Копирование ---
function copyToClipboard(text, type) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(type);
    }).catch(err => console.error('Ошибка:', err));
}

function showToast(type) {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}