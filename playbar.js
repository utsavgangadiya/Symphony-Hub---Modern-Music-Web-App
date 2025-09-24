
        const tracks = [
            { id: 1, title: "Electronic Vibe", artist: "AI Beat", audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", coverSrc: "https://placehold.co/192x192/1DB954/ffffff?text=AI+Vibe", albumCover: "https://placehold.co/300x300/1DB954/ffffff?text=AI+Vibe" },
            { id: 2, title: "Acoustic Journey", artist: "Guitar Hero", audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", coverSrc: "https://placehold.co/192x192/3498db/ffffff?text=Acoustic", albumCover: "https://placehold.co/300x300/3498db/ffffff?text=Acoustic+Journey" },
            { id: 3, title: "Chillwave Dream", artist: "Synth Mind", audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", coverSrc: "https://placehold.co/192x192/e74c3c/ffffff?text=Chillwave", albumCover: "https://placehold.co/300x300/e74c3c/ffffff?text=Chillwave+Dream" },
            { id: 4, title: "Piano Serenade", artist: "Melody Maker", audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", coverSrc: "https://placehold.co/192x192/2ecc71/ffffff?text=Piano", albumCover: "https://placehold.co/300x300/2ecc71/ffffff?text=Piano+Serenade" },
        ];

        // DOM Elements
        const audioPlayer = document.getElementById('audio-player');
        const playPauseBtn = document.getElementById('play-pause-btn');
        const playIcon = document.getElementById('play-icon');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const progressBar = document.getElementById('progress-bar');
        const currentTimeEl = document.getElementById('current-time');
        const durationEl = document.getElementById('duration');
        const albumArt = document.getElementById('album-art');
        const songTitleEl = document.getElementById('song-title');
        const artistNameEl = document.getElementById('artist-name');
        const menuBtn = document.getElementById('menu-btn');
        const closeMenuBtn = document.getElementById('close-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const songListEl = document.getElementById('song-list');

        let currentTrackIndex = 0;
        let isPlaying = false;

        // Function to create a song card
        function createSongCard(track) {
            const card = document.createElement('div');
            card.className = "bg-gray-800 rounded-xl p-4 shadow-lg transform transition-transform duration-300 hover:scale-105 group relative overflow-hidden";
            card.innerHTML = `
                <img src="${track.albumCover}" alt="${track.title} Album Art" class="rounded-xl w-full h-auto mb-4">
                <div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button data-track-id="${track.id}" class="play-card-btn w-12 h-12 rounded-full bg-symphony-green text-white flex items-center justify-center transform transition-transform duration-200 hover:scale-110 active:scale-95">
                        <i class="fas fa-play text-xl"></i>
                    </button>
                </div>
                <h3 class="text-lg font-semibold truncate">${track.title}</h3>
                <p class="text-gray-400 text-sm">${track.artist}</p>
            `;
            return card;
        }

        // Function to render song cards
        function renderSongs() {
            songListEl.innerHTML = '';
            tracks.forEach(track => {
                const card = createSongCard(track);
                songListEl.appendChild(card);
            });
            // Attach event listeners to the new buttons
            document.querySelectorAll('.play-card-btn').forEach(button => {
                button.addEventListener('click', (event) => {
                    const trackId = parseInt(event.currentTarget.dataset.trackId);
                    const index = tracks.findIndex(t => t.id === trackId);
                    if (index !== -1) {
                        loadTrack(index);
                        togglePlayPause(true); // Always play when a new song is selected
                    }
                });
            });
        }

        // Function to load a track
        function loadTrack(index) {
            currentTrackIndex = index;
            const track = tracks[currentTrackIndex];
            audioPlayer.src = track.audioSrc;
            albumArt.src = track.coverSrc;
            songTitleEl.textContent = track.title;
            artistNameEl.textContent = track.artist;
        }

        // Function to play/pause the audio
        function togglePlayPause(forcePlay = false) {
            if (isPlaying && !forcePlay) {
                audioPlayer.pause();
                albumArt.classList.add('paused');
                playIcon.classList.remove('fa-pause');
                playIcon.classList.add('fa-play');
                isPlaying = false;
            } else {
                audioPlayer.play();
                albumArt.classList.remove('paused');
                playIcon.classList.remove('fa-play');
                playIcon.classList.add('fa-pause');
                isPlaying = true;
            }
        }

        // Function to format time (e.g., 65 seconds to 1:05)
        function formatTime(seconds) {
            if (isNaN(seconds) || seconds < 0) {
                return "0:00";
            }
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = Math.floor(seconds % 60);
            return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
        }

        // Event Listeners
        playPauseBtn.addEventListener('click', () => togglePlayPause());
        prevBtn.addEventListener('click', () => {
            currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
            loadTrack(currentTrackIndex);
            togglePlayPause(true);
        });
        nextBtn.addEventListener('click', () => {
            currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
            loadTrack(currentTrackIndex);
            togglePlayPause(true);
        });
        
        audioPlayer.addEventListener('timeupdate', () => {
            const currentTime = audioPlayer.currentTime;
            const duration = audioPlayer.duration;
            progressBar.value = (currentTime / duration) * 100;
            currentTimeEl.textContent = formatTime(currentTime);
        });

        audioPlayer.addEventListener('loadedmetadata', () => {
            durationEl.textContent = formatTime(audioPlayer.duration);
        });

        progressBar.addEventListener('input', () => {
            const newTime = (progressBar.value / 100) * audioPlayer.duration;
            audioPlayer.currentTime = newTime;
        });

        audioPlayer.addEventListener('ended', () => {
            currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
            loadTrack(currentTrackIndex);
            togglePlayPause(true);
        });

        // Mobile menu functionality
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('-translate-x-full');
        });
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('-translate-x-full');
        });

        // Initial setup
        window.onload = () => {
            renderSongs();
            loadTrack(currentTrackIndex);
        };
    