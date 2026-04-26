window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

function handleScrollAnimation() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);

// 轮播图功能
function initCarousel() {
    const carousels = document.querySelectorAll('.carousel');
    
    carousels.forEach(carousel => {
        const slides = carousel.querySelector('.carousel-slides');
        const slideItems = carousel.querySelectorAll('.carousel-slide');
        const prevBtn = carousel.querySelector('.carousel-control.prev');
        const nextBtn = carousel.querySelector('.carousel-control.next');
        const indicators = carousel.querySelectorAll('.carousel-indicator');
        
        let currentIndex = 0;
        const slideCount = slideItems.length;
        
        function updateCarousel() {
            slides.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            // 更新指示器
            indicators.forEach((indicator, index) => {
                if (index === currentIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
        
        function nextSlide() {
            currentIndex = (currentIndex + 1) % slideCount;
            updateCarousel();
        }
        
        function prevSlide() {
            currentIndex = (currentIndex - 1 + slideCount) % slideCount;
            updateCarousel();
        }
        
        // 按钮事件
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        // 指示器事件
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
            });
        });
        
        // 缩略图点击事件
        const thumbnails = carousel.parentElement.querySelectorAll('.image-grid img');
        thumbnails.forEach((thumbnail, index) => {
            thumbnail.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
                
                // 更新缩略图状态
                thumbnails.forEach(thumb => thumb.classList.remove('active'));
                thumbnail.classList.add('active');
            });
        });
        
        // 自动轮播
        setInterval(nextSlide, 5000);
    });
}

// 可弹奏钢琴功能
function initPiano() {
    const pianoContainer = document.getElementById('piano-container');
    if (!pianoContainer) return;
    
    const keys = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    const octaves = 2;
    
    for (let octave = 0; octave < octaves; octave++) {
        for (let i = 0; i < keys.length; i++) {
            const key = document.createElement('div');
            key.classList.add('piano-key', 'white-key');
            key.dataset.note = `${keys[i]}${octave + 4}`;
            
            // 添加黑键
            if (keys[i] !== 'E' && keys[i] !== 'B') {
                const blackKey = document.createElement('div');
                blackKey.classList.add('piano-key', 'black-key');
                blackKey.dataset.note = `${keys[i]}#${octave + 4}`;
                key.appendChild(blackKey);
            }
            
            pianoContainer.appendChild(key);
        }
    }
    
    // 绑定事件
    bindPianoEvents();
}

// 钢琴模拟器功能
function initPianoSimulator() {
    const pianoSimulators = document.querySelectorAll('.piano-simulator');
    if (pianoSimulators.length === 0) return;
    
    // 绑定事件
    bindPianoEvents();
}

// 绑定钢琴事件
function bindPianoEvents() {
    // 键盘事件
    document.addEventListener('keydown', (e) => {
        const keyMap = {
            'a': 'a', 'w': 'w', 's': 's', 'e': 'e', 'd': 'd',
            'f': 'f', 't': 't', 'g': 'g', 'y': 'y', 'h': 'h',
            'u': 'u', 'j': 'j', 'k': 'k', 'o': 'o', 'l': 'l',
            ';': ';'
        };
        
        const key = keyMap[e.key.toLowerCase()];
        if (key) {
            playPianoKey(key);
        }
    });
    
    // 鼠标事件
    const pianoKeys = document.querySelectorAll('.piano-key');
    pianoKeys.forEach(key => {
        key.addEventListener('mousedown', () => {
            const keyValue = key.dataset.key;
            if (keyValue) {
                playPianoKey(keyValue);
            } else {
                // 对于旧的钢琴实现
                key.classList.add('active');
                setTimeout(() => {
                    key.classList.remove('active');
                }, 300);
            }
        });
    });
}

// 钢琴音效映射
const pianoSounds = {
    'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4',
    'f': 'F4', 't': 'F#4', 'g': 'G4', 'y': 'G#4', 'h': 'A4',
    'u': 'A#4', 'j': 'B4', 'k': 'C5', 'o': 'C#5', 'l': 'D5',
    ';': 'D#5'
};

// 音频上下文
let audioContext = null;

// 初始化音频上下文
function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// 播放钢琴音效
function playPianoSound(note) {
    initAudioContext();
    
    // 创建振荡器
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    // 设置频率（根据音符）
    const frequencies = {
        'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13, 'E4': 329.63,
        'F4': 349.23, 'F#4': 369.99, 'G4': 392.00, 'G#4': 415.30, 'A4': 440.00,
        'A#4': 466.16, 'B4': 493.88, 'C5': 523.25, 'C#5': 554.37, 'D5': 587.33, 'D#5': 622.25
    };
    
    oscillator.frequency.setValueAtTime(frequencies[note] || 440, audioContext.currentTime);
    
    // 设置波形
    oscillator.type = 'sine';
    
    // 连接节点
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // 设置音量
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
    
    // 开始播放
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1);
}

// 播放钢琴键
function playPianoKey(key) {
    const pianoKey = document.querySelector(`.piano-key[data-key="${key}"]`);
    if (pianoKey) {
        // 播放视觉效果
        pianoKey.classList.add('active');
        setTimeout(() => {
            pianoKey.classList.remove('active');
        }, 300);
        
        // 播放音效
        const note = pianoSounds[key];
        if (note) {
            playPianoSound(note);
        }
    }
}

function playNote(note) {
    // 模拟播放音符
    const key = document.querySelector(`[data-note="${note}"]`);
    if (key) {
        key.classList.add('active');
        setTimeout(() => {
            key.classList.remove('active');
        }, 300);
    }
}

document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name')?.value;
        const phone = document.getElementById('phone')?.value;
        const email = document.getElementById('email')?.value;
        const message = document.getElementById('message')?.value;
        
        if (name && phone && email && message) {
            alert('感谢您的留言，我们会尽快与您联系！');
            this.reset();
        } else {
            alert('请填写完整的信息');
        }
    });
});

// 初始化
window.addEventListener('DOMContentLoaded', function() {
    initCarousel();
    initPiano();
    initPianoSimulator();
});