export class MusicPlayer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        
        // Danh sách nhạc
        this.tracks = [
            { title: "Trên Tình Bạn Dưới Tình Yêu", author: "MIN", url: "/frontend/public/audio/min_tren_tinh_ban.mp3" },
            { title: "Tình Yêu Khủng Long", author: "FAY", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
            { title: "Nơi Này Có Anh (Lofi Ver)", author: "Sơn Tùng M-TP", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" }
        ];
        
        this.currentTrackIndex = 0;
        this.isPlaying = false;
        this.audio = new Audio(this.tracks[this.currentTrackIndex].url);
        
        // Lặp lại playlist khi hết bài cuối
        this.audio.addEventListener('ended', () => this.nextTrack());

        this.render();
        this.bindEvents();
    }

    render() {
        if (!this.container) return;

        this.container.innerHTML = `
            <style>
                .music-bar {
                    position: fixed;
                    bottom: 24px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(15, 15, 20, 0.65);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 40px;
                    padding: 8px 16px 8px 8px;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    z-index: 9999;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(167, 139, 250, 0.2);
                    transition: all 0.3s ease;
                    width: max-content;
                    max-width: 90vw;
                }
                
                .music-bar:hover {
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(167, 139, 250, 0.4);
                    border-color: rgba(167, 139, 250, 0.3);
                }

                .disk-cover {
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, var(--accent-primary), var(--accent-cta));
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 15px rgba(124, 58, 237, 0.5);
                    animation: spin 4s linear infinite;
                    animation-play-state: paused; /* Mặc định dừng */
                }
                .disk-cover.playing {
                    animation-play-state: running;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .song-info {
                    display: flex;
                    flex-direction: column;
                    width: 120px;
                    overflow: hidden;
                    white-space: nowrap;
                }

                .song-title-wrapper {
                    display: inline-block;
                }

                /* Lướt chữ qua lại */
                .marquee-text {
                    display: inline-block;
                    font-size: 0.9rem;
                    font-weight: 700;
                    color: white;
                    padding-left: 100%;
                    animation: scroll-left 10s linear infinite;
                }
                @keyframes scroll-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }

                .song-author {
                    font-size: 0.75rem;
                    color: var(--accent-secondary);
                    margin-top: 2px;
                }

                .controls {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .btn-music {
                    background: transparent;
                    border: none;
                    color: white;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    transition: all 0.2s;
                }
                .btn-music:hover {
                    background: rgba(255, 255, 255, 0.1);
                    color: var(--accent-cta);
                    transform: scale(1.1);
                }

                .btn-play {
                    background: var(--accent-cta);
                    color: white;
                    box-shadow: 0 0 15px rgba(244, 63, 94, 0.5);
                }
                .btn-play:hover {
                    background: #e11d48;
                    color: white;
                    box-shadow: 0 0 25px rgba(244, 63, 94, 0.8);
                }

                /* Audio Visualizer (Sóng âm 4 chấm) */
                .disk-wrapper {
                    position: relative;
                    width: 44px;
                    height: 44px;
                }
                .visualizer {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    display: flex;
                    align-items: flex-end;
                    justify-content: center;
                    gap: 3px;
                    height: 24px;
                    z-index: 10;
                    pointer-events: none; /* Tránh block tương tác đĩa */
                }
                .bar {
                    width: 4px;
                    height: 4px;
                    background: var(--accent-success);
                    border-radius: 2px;
                    transition: height 0.05s ease;
                    box-shadow: 0 0 5px var(--accent-success);
                }

                @media (max-width: 480px) {
                    .music-bar {
                        padding: 6px 12px 6px 6px;
                        bottom: 16px;
                    }
                    .song-info { width: 90px; }
                }
            </style>

            <div class="music-bar">
                <!-- Đĩa nhạc & Visualizer Overlay -->
                <div class="disk-wrapper" id="disk-wrapper">
                    <!-- Sóng âm đè lên giữa đĩa nhạc -->
                    <div class="visualizer" id="visualizer">
                        <div class="bar" id="bar-1"></div>
                        <div class="bar" id="bar-2"></div>
                        <div class="bar" id="bar-3"></div>
                        <div class="bar" id="bar-4"></div>
                    </div>
                    <div class="disk-cover" id="disk">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: white; opacity: 0.5;"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
                    </div>
                </div>

                <!-- Chữ lướt -->
                <div class="song-info">
                    <div class="song-title-wrapper">
                        <span class="marquee-text" id="song-title">${this.tracks[this.currentTrackIndex].title}</span>
                    </div>
                    <span class="song-author" id="song-author">${this.tracks[this.currentTrackIndex].author}</span>
                </div>

                <!-- Điều khiển -->
                <div class="controls">
                    <button class="btn-music" id="btn-prev" title="Bài trước">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
                    </button>
                    
                    <button class="btn-music btn-play" id="btn-play" title="Phát / Dừng">
                        <svg id="icon-play" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        <svg id="icon-pause" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="display: none;"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                    </button>
                    
                    <button class="btn-music" id="btn-next" title="Bài tiếp">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
                    </button>
                </div>
            </div>
        `;
    }

    bindEvents() {
        const btnPlay = document.getElementById('btn-play');
        const btnPrev = document.getElementById('btn-prev');
        const btnNext = document.getElementById('btn-next');
        
        if (!btnPlay) return;

        btnPlay.addEventListener('click', () => {
            if (!this.audioContextInitialized) {
                this.initAudioVisualizer();
            }
            if (this.isPlaying) {
                this.pause();
            } else {
                this.play();
            }
        });

        btnPrev.addEventListener('click', () => {
            if (!this.audioContextInitialized) this.initAudioVisualizer();
            this.prevTrack();
        });
        btnNext.addEventListener('click', () => {
            if (!this.audioContextInitialized) this.initAudioVisualizer();
            this.nextTrack();
        });
    }

    initAudioVisualizer() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            
            // Xử lý lỗi CORS khi phân tích audio (vì dùng link ngoài)
            this.audio.crossOrigin = "anonymous";
            
            this.source = this.audioContext.createMediaElementSource(this.audio);
            this.source.connect(this.analyser);
            this.analyser.connect(this.audioContext.destination);
            
            this.analyser.fftSize = 64; // Càng nhỏ thì lấy càng ít dải tần, phù hợp với 4 thanh bar
            this.bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(this.bufferLength);
            
            this.audioContextInitialized = true;
            this.animateVisualizer();
        } catch (e) {
            console.error("Lỗi khởi tạo Audio Context cho Visualizer:", e);
        }
    }

    animateVisualizer() {
        requestAnimationFrame(() => this.animateVisualizer());
        
        if (!this.isPlaying || !this.analyser) {
            // Khi dừng nhạc, để các thanh bar rớt xuống thấp nhất (4px)
            for(let i = 1; i <= 4; i++) {
                const bar = document.getElementById('bar-' + i);
                if (bar) bar.style.height = '4px';
            }
            return;
        }

        this.analyser.getByteFrequencyData(this.dataArray);

        // Chúng ta có 4 thanh, lấy trung bình của 4 dải tần (Bass, Low-mid, Mid, High)
        const step = Math.floor(this.bufferLength / 4);
        
        for (let i = 0; i < 4; i++) {
            let sum = 0;
            for (let j = 0; j < step; j++) {
                sum += this.dataArray[i * step + j];
            }
            let average = sum / step;
            
            // Map giá trị (0-255) sang chiều cao (4px - 24px)
            let height = 4 + (average / 255) * 20;
            
            const bar = document.getElementById('bar-' + (i + 1));
            if (bar) {
                bar.style.height = height + 'px';
            }
        }
    }

    updateUI() {
        // Cập nhật text
        const titleEl = document.getElementById('song-title');
        const authorEl = document.getElementById('song-author');
        if (titleEl) {
            titleEl.innerText = this.tracks[this.currentTrackIndex].title;
            // Khởi động lại animation lướt chữ bằng cách clone node
            titleEl.style.animation = 'none';
            titleEl.offsetHeight; // trigger reflow
            titleEl.style.animation = null; 
        }
        if (authorEl) authorEl.innerText = this.tracks[this.currentTrackIndex].author;

        // Cập nhật nút Play/Pause
        const iconPlay = document.getElementById('icon-play');
        const iconPause = document.getElementById('icon-pause');
        const disk = document.getElementById('disk');
        const visualizer = document.getElementById('visualizer');

        if (this.isPlaying) {
            if (iconPlay) iconPlay.style.display = 'none';
            if (iconPause) iconPause.style.display = 'block';
            if (disk) disk.classList.add('playing');
        } else {
            if (iconPlay) iconPlay.style.display = 'block';
            if (iconPause) iconPause.style.display = 'none';
            if (disk) disk.classList.remove('playing');
        }
    }

    play() {
        // Cần resume AudioContext nếu nó bị suspended bởi browser
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
        
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateUI();
        }).catch(e => console.log('Chưa tương tác với trình duyệt để autoplay:', e));
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updateUI();
    }

    nextTrack() {
        this.currentTrackIndex = (this.currentTrackIndex + 1) % this.tracks.length;
        this.loadAndPlay();
    }

    prevTrack() {
        this.currentTrackIndex = (this.currentTrackIndex - 1 + this.tracks.length) % this.tracks.length;
        this.loadAndPlay();
    }

    loadAndPlay() {
        this.audio.src = this.tracks[this.currentTrackIndex].url;
        // Đảm bảo crossorigin được gán lại khi đổi src
        this.audio.crossOrigin = "anonymous";
        this.audio.load();
        this.updateUI();
        
        // Luôn phát nhạc khi đổi bài nếu người dùng đã có tương tác
        this.play();
    }
}
