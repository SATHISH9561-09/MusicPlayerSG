// Songs data with provided URLs
const songs = [
    {
        id: 1,
        title: 'Kuru-Kuru',
        artist: '$ Music',
        url: 'https://res.cloudinary.com/dscqkrpbs/video/upload/q_auto/f_auto/v1778236981/Kuru-Kuru_dsyg6x.mp3'
    },
    {
        id: 2,
        title: 'Chittuku-Chittuku',
        artist: 'MassTamilan',
        url: 'https://res.cloudinary.com/dscqkrpbs/video/upload/q_auto/f_auto/v1778236987/Chittuku-Chittuku-MassTamilan.org_qrfa1f.mp3'
    },
    {
        id: 3,
        title: 'Mangalyam',
        artist: 'MassTamilan',
        url: 'https://res.cloudinary.com/dscqkrpbs/video/upload/q_auto/f_auto/v1778236990/Mangalyam-MassTamilan.io_uikz34.mp3'
    },
    {
        id: 4,
        title: 'Manogari',
        artist: '$ Music',
        url: 'https://res.cloudinary.com/dscqkrpbs/video/upload/q_auto/f_auto/v1778236993/Manogari_vs9o43.mp3'
    },
    {
        id: 5,
        title: 'Naanga Naalu Peru',
        artist: 'From Karuppu - Masstamilan',
        url: 'https://res.cloudinary.com/dscqkrpbs/video/upload/q_auto/f_auto/v1779124079/Naanga_Naalu_Peru_From_Karuppu_-_Masstamilan.MY_kvuo75.mp3'
    }
];

// DOM Elements
const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progressInput = document.getElementById('progressInput');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeInput = document.getElementById('volumeInput');
const songsList = document.getElementById('songsList');
const playerTitle = document.querySelector('.player-title');
const playerArtist = document.querySelector('.player-artist');
const songTitle = document.querySelector('.song-title');
const songArtist = document.querySelector('.song-artist');
const likeBtn = document.getElementById('likeBtn');
const searchInput = document.getElementById('searchInput');
const searchContainer = document.getElementById('searchContainer');
const searchResults = document.getElementById('searchResults');
const pageTitle = document.getElementById('pageTitle');
const nowPlayingSection = document.getElementById('nowPlayingSection');
const playlistSection = document.getElementById('playlistSection');
const likedSongsSection = document.getElementById('likedSongsSection');
const recentlyPlayedSection = document.getElementById('recentlyPlayedSection');
const likedSongsList = document.getElementById('likedSongsList');
const recentlyPlayedList = document.getElementById('recentlyPlayedList');

// Navigation buttons
const homeBtn = document.getElementById('homeBtn');
const searchNavBtn = document.getElementById('searchNavBtn');
const libraryBtn = document.getElementById('libraryBtn');
const likedSongsBtn = document.getElementById('likedSongsBtn');
const recentlyPlayedBtn = document.getElementById('recentlyPlayedBtn');

// Player state
let currentSongIndex = 0;
let isPlaying = false;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one
let likedSongs = JSON.parse(localStorage.getItem('likedSongs')) || [];
let recentlyPlayed = JSON.parse(localStorage.getItem('recentlyPlayed')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderSongs();
    audio.volume = volumeInput.value / 100;
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Navigation
    homeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showHome();
    });

    searchNavBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSearch();
    });

    libraryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showLibrary();
    });

    likedSongsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showLikedSongs();
    });

    recentlyPlayedBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showRecentlyPlayed();
    });

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length === 0) {
            searchResults.innerHTML = '';
            return;
        }
        
        const filtered = songs.filter(song => 
            song.title.toLowerCase().includes(query) || 
            song.artist.toLowerCase().includes(query)
        );
        
        displaySearchResults(filtered);
    });

    // Like button
    likeBtn.addEventListener('click', () => {
        if (currentSongIndex >= 0 && currentSongIndex < songs.length) {
            toggleLikeSong(songs[currentSongIndex].id);
        }
    });
}

// Navigation functions
function showHome() {
    searchContainer.style.display = 'none';
    nowPlayingSection.style.display = 'block';
    playlistSection.style.display = 'block';
    likedSongsSection.style.display = 'none';
    recentlyPlayedSection.style.display = 'none';
    pageTitle.textContent = 'Now Playing';
    updateNavigation('home');
}

function showSearch() {
    searchContainer.style.display = 'block';
    nowPlayingSection.style.display = 'none';
    playlistSection.style.display = 'none';
    likedSongsSection.style.display = 'none';
    recentlyPlayedSection.style.display = 'none';
    pageTitle.textContent = 'Search Songs';
    searchInput.focus();
    updateNavigation('search');
}

function showLibrary() {
    searchContainer.style.display = 'none';
    nowPlayingSection.style.display = 'none';
    playlistSection.style.display = 'block';
    likedSongsSection.style.display = 'none';
    recentlyPlayedSection.style.display = 'none';
    pageTitle.textContent = 'Your Library';
    updateNavigation('library');
}

function showLikedSongs() {
    searchContainer.style.display = 'none';
    nowPlayingSection.style.display = 'none';
    playlistSection.style.display = 'none';
    likedSongsSection.style.display = 'block';
    recentlyPlayedSection.style.display = 'none';
    renderLikedSongs();
    updateNavigation('liked');
}

function showRecentlyPlayed() {
    searchContainer.style.display = 'none';
    nowPlayingSection.style.display = 'none';
    playlistSection.style.display = 'none';
    likedSongsSection.style.display = 'none';
    recentlyPlayedSection.style.display = 'block';
    renderRecentlyPlayed();
    updateNavigation('recently');
}

function updateNavigation(active) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    if (active === 'home') homeBtn.classList.add('active');
    else if (active === 'search') searchNavBtn.classList.add('active');
    else if (active === 'library') libraryBtn.classList.add('active');
}

// Search display
function displaySearchResults(filtered) {
    searchResults.innerHTML = '';
    if (filtered.length === 0) {
        searchResults.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No songs found</p>';
        return;
    }
    
    filtered.forEach(song => {
        const songItem = createSongItem(song, 'search');
        searchResults.appendChild(songItem);
    });
}

// Render songs list
function renderSongs() {
    songsList.innerHTML = '';
    songs.forEach((song, index) => {
        const songItem = createSongItem(song, 'main', index);
        songsList.appendChild(songItem);
    });
}

// Create song item element
function createSongItem(song, type, index = null) {
    const songItem = document.createElement('div');
    songItem.className = 'song-item';
    
    if (type === 'main' && index === currentSongIndex) {
        songItem.classList.add('active');
    }
    
    const songInfo = document.createElement('div');
    songInfo.className = 'song-item-info';
    songInfo.innerHTML = `
        <div class="song-item-title">🎵 ${song.title}</div>
        <div class="song-item-artist">${song.artist}</div>
    `;
    
    songItem.appendChild(songInfo);
    
    const duration = document.createElement('div');
    duration.style.display = 'flex';
    duration.style.alignItems = 'center';
    duration.style.gap = '10px';
    
    const durationText = document.createElement('span');
    durationText.className = 'song-item-duration';
    durationText.textContent = '3:45';
    
    const likeBtn = document.createElement('button');
    likeBtn.className = 'like-song-btn';
    if (likedSongs.includes(song.id)) {
        likeBtn.classList.add('liked');
        likeBtn.textContent = '❤️';
    } else {
        likeBtn.textContent = '🤍';
    }
    
    likeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLikeSong(song.id);
        likeBtn.classList.toggle('liked');
        likeBtn.textContent = likeBtn.classList.contains('liked') ? '❤️' : '🤍';
    });
    
    duration.appendChild(durationText);
    duration.appendChild(likeBtn);
    songItem.appendChild(duration);
    
    songItem.addEventListener('click', () => {
        currentSongIndex = songs.findIndex(s => s.id === song.id);
        loadSong();
        play();
        updateActiveItem();
        addToRecentlyPlayed(song.id);
    });
    
    return songItem;
}

// Like song functionality
function toggleLikeSong(songId) {
    const index = likedSongs.indexOf(songId);
    if (index > -1) {
        likedSongs.splice(index, 1);
    } else {
        likedSongs.push(songId);
    }
    localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
    updateLikeButton();
}

// Recently played functionality
function addToRecentlyPlayed(songId) {
    const index = recentlyPlayed.indexOf(songId);
    if (index > -1) {
        recentlyPlayed.splice(index, 1);
    }
    recentlyPlayed.unshift(songId);
    if (recentlyPlayed.length > 20) {
        recentlyPlayed.pop();
    }
    localStorage.setItem('recentlyPlayed', JSON.stringify(recentlyPlayed));
}

// Render liked songs
function renderLikedSongs() {
    likedSongsList.innerHTML = '';
    if (likedSongs.length === 0) {
        likedSongsList.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No liked songs yet</p>';
        return;
    }
    
    likedSongs.forEach(songId => {
        const song = songs.find(s => s.id === songId);
        if (song) {
            const songItem = createSongItem(song, 'liked');
            likedSongsList.appendChild(songItem);
        }
    });
}

// Render recently played
function renderRecentlyPlayed() {
    recentlyPlayedList.innerHTML = '';
    if (recentlyPlayed.length === 0) {
        recentlyPlayedList.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No recently played songs</p>';
        return;
    }
    
    recentlyPlayed.forEach(songId => {
        const song = songs.find(s => s.id === songId);
        if (song) {
            const songItem = createSongItem(song, 'recent');
            recentlyPlayedList.appendChild(songItem);
        }
    });
}

// Load song
function loadSong() {
    const song = songs[currentSongIndex];
    audio.src = song.url;
    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    updateLikeButton();
}

// Update like button
function updateLikeButton() {
    const song = songs[currentSongIndex];
    if (likedSongs.includes(song.id)) {
        likeBtn.textContent = '❤️';
        likeBtn.classList.add('liked');
    } else {
        likeBtn.textContent = '🤍';
        likeBtn.classList.remove('liked');
    }
}

// Play song
function play() {
    if (!audio.src) {
        loadSong();
    }
    audio.play().catch(error => {
        console.log('Playback error:', error);
    });
    isPlaying = true;
    updatePlayButton();
}

// Pause song
function pause() {
    audio.pause();
    isPlaying = false;
    updatePlayButton();
}

// Toggle play/pause
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pause();
    } else {
        play();
    }
});

// Update play button
function updatePlayButton() {
    playBtn.textContent = isPlaying ? '⏸️' : '▶️';
}

// Next song
nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong();
    play();
    updateActiveItem();
    addToRecentlyPlayed(songs[currentSongIndex].id);
});

// Previous song
prevBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong();
    play();
    updateActiveItem();
    addToRecentlyPlayed(songs[currentSongIndex].id);
});

// Repeat functionality
repeatBtn.addEventListener('click', () => {
    repeatMode = (repeatMode + 1) % 3;
    updateRepeatButton();
});

function updateRepeatButton() {
    if (repeatMode === 0) {
        repeatBtn.textContent = '🔁';
        repeatBtn.style.color = '#fff';
    } else if (repeatMode === 1) {
        repeatBtn.textContent = '🔁';
        repeatBtn.style.color = '#9333ea';
    } else if (repeatMode === 2) {
        repeatBtn.textContent = '🔂';
        repeatBtn.style.color = '#9333ea';
    }
}

// Update active item in list
function updateActiveItem() {
    const items = document.querySelectorAll('.song-item');
    items.forEach((item, index) => {
        if (index === currentSongIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Progress bar - Update progress
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = percent + '%';
        progressInput.value = percent;
        
        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
});

// Progress bar - Click to seek
progressInput.addEventListener('input', (e) => {
    const percent = e.target.value;
    const seekTime = (percent / 100) * audio.duration;
    audio.currentTime = seekTime;
});

// Volume control
volumeInput.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
});

// Format time
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Song ended event
audio.addEventListener('ended', () => {
    if (repeatMode === 2) {
        // Repeat one
        audio.currentTime = 0;
        play();
    } else {
        // Move to next song
        nextBtn.click();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Prevent shortcuts when typing in search
    if (e.target.id === 'searchInput') return;
    
    if (e.code === 'Space') {
        e.preventDefault();
        playBtn.click();
    }
    
    // Forward (Right arrow, D key, or period)
    if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D' || e.key === '.') {
        e.preventDefault();
        nextBtn.click();
    }
    
    // Backward (Left arrow, A key, or comma)
    if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === ',') {
        e.preventDefault();
        prevBtn.click();
    }
    
    // Pause/Play on P key
    if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        playBtn.click();
    }
});

// Add some visual feedback when songs play
audio.addEventListener('play', () => {
    isPlaying = true;
    updatePlayButton();
});

audio.addEventListener('pause', () => {
    isPlaying = false;
    updatePlayButton();
});

// Error handling
audio.addEventListener('error', () => {
    console.log('Audio error - trying next song');
    nextBtn.click();
});

// Initial load
loadSong();
