// 1. Audio Element Setup (Using a sample royalty-free track)
const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
let isPlaying = false;

// 2. DOM Elements
const mainPlayBtn = document.querySelector(".main-play i");
const progressBar = document.querySelector(".progress");
const progressBarContainer = document.querySelector(".progress-bar");
const volumeBar = document.querySelector(".volume-progress");
const volumeContainer = document.querySelector(".volume-bar");
const currentTimeEl = document.querySelector(".progress-bar-container span:first-child");
const totalTimeEl = document.querySelector(".progress-bar-container span:last-child");

// Track Info Elements (To update when a card is clicked)
const trackImage = document.querySelector(".track-info img");
const trackTitle = document.querySelector(".track-info h5");
const trackArtist = document.querySelector(".track-info p");

// 3. Play / Pause Functionality
function togglePlay() {
    if (isPlaying) {
        audio.pause();
        mainPlayBtn.classList.replace("fa-circle-pause", "fa-circle-play");
    } else {
        audio.play();
        mainPlayBtn.classList.replace("fa-circle-play", "fa-circle-pause");
    }
    isPlaying = !isPlaying;
}

// Event listener for the main bottom play button
document.querySelector(".main-play").addEventListener("click", togglePlay);

// 4. Update Progress Bar & Time Display
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        // Update progress bar width
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progressBar.style.width = `${progressPercent}%`;

        // Calculate and format current time
        let currMins = Math.floor(audio.currentTime / 60);
        let currSecs = Math.floor(audio.currentTime % 60);
        if (currSecs < 10) currSecs = `0${currSecs}`;
        currentTimeEl.innerText = `${currMins}:${currSecs}`;

        // Calculate and format total duration
        let durMins = Math.floor(audio.duration / 60);
        let durSecs = Math.floor(audio.duration % 60);
        if (durSecs < 10) durSecs = `0${durSecs}`;
        totalTimeEl.innerText = `${durMins}:${durSecs}`;
    }
});

// 5. Click Anywhere on Progress Bar to Seek
progressBarContainer.addEventListener("click", (e) => {
    const width = progressBarContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    if (duration) {
        audio.currentTime = (clickX / width) * duration;
    }
});

// 6. Volume Control
volumeContainer.addEventListener("click", (e) => {
    const width = volumeContainer.clientWidth;
    const clickX = e.offsetX;
    const volumeLevel = clickX / width;
    
    audio.volume = volumeLevel;
    volumeBar.style.width = `${volumeLevel * 100}%`;
});

// 7. Make Music Cards Playable
// Dummy music data matching our HTML cards
const songData = [
    { title: "Daily Mix 1", artist: "Lofi Dreamer", img: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&auto=format&fit=crop", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { title: "Rock Classics", artist: "The Anthems", img: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=300&auto=format&fit=crop", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { title: "Chill Vibes", artist: "Relax Crew", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&auto=format&fit=crop", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

const cards = document.querySelectorAll(".card");
cards.forEach((card, index) => {
    card.addEventListener("click", () => {
        // Change audio source to the selected card's song URL
        audio.src = songData[index].url;
        
        // Update UI info in the player bar
        trackImage.src = songData[index].img;
        trackTitle.innerText = songData[index].title;
        trackArtist.innerText = songData[index].artist;

        // Reset and Play
        isPlaying = false;
        togglePlay();
    });
});