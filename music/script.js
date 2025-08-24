const songs = [
  { title: "Ee Rathale", artist: "Yuvan Shankar Raja", src: "[iSongs.info] 01 - Ee Raathale.mp3", cover: "https://cdn.wallpapersafari.com/76/88/6hctxr.jpg" },
  { title: "Itu Itu Ani Chitikelu Evvarivo", artist: "Shreya Ghoshal", src: "[iSongs.info] 01 - Itu Itu Ani Chitikelu Evvarivo.mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsjnBvn2LzqcKo0Ioe95TckDmeuzsIBLHB7A&s" },
  { title: "Kollakotte", artist: "Anirudh Ravichander", src: "[iSongs.info] 02 - Kollagotte.mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5hoT4zFFjPa2rlLibrW2XdEuc5TB3ZXazdQ&s" },
  { title: "Chilipiga", artist: "Karthik", src: "[iSongs.info] 02 - Chilipiga.mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT92Qi2rLq5l51YYx-zbSY1aXIAkkya78imOw&s" },
  { title: "Nuvvena", artist: "K. M. Radha Krishnan", src: "[iSongs.info] 03 - Nuvvena.mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUM9KjisW8Z3Ncqhqtqfe0HhUG8p1H0KyvmA&s" },
  { title: "Nippulanti Nirudyogi", artist: "LV Revanth", src: "music/[iSongs.info] 06 - Nippulanti Nirudyogi.mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEuYDl0O8Ff2kSnxECtxGeOI2uLb5euVbscg&s" }
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

function updatePlaylistHighlight() {
  const items = playlist.querySelectorAll('li');
  items.forEach((item,index)=>
    index===songIndex ? item.classList.add('active') : item.classList.remove('active')
  );
}

function playSong(){
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸";
  playBtn.classList.add('playing');
  cover.classList.add('pulse');
}

function pauseSong(){
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶";
  playBtn.classList.remove('playing');
  cover.classList.remove('pulse');
}

playBtn.addEventListener("click",()=>isPlaying?pauseSong():playSong());

function nextSong() { 
  songIndex = (songIndex + 1) % songs.length; 
  loadSong(songs[songIndex]); 
  // Do NOT call playSong() here
  pauseSong(); // Ensures playback is stopped
}

function prevSong() { 
  songIndex = (songIndex - 1 + songs.length) % songs.length; 
  loadSong(songs[songIndex]); 
  pauseSong(); // Ensures playback is stopped
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

audio.addEventListener("timeupdate", ()=>{
  const {duration,currentTime} = audio;
  if(duration){
    progress.style.width = (currentTime/duration)*100 + "%";
    currentTimeEl.textContent = `${Math.floor(currentTime/60)}:${Math.floor(currentTime%60).toString().padStart(2,"0")}`;
    durationEl.textContent = `${Math.floor(duration/60)}:${Math.floor(duration%60).toString().padStart(2,"0")}`;
  }
});

progressContainer.addEventListener("click", e=>{
  const width = progressContainer.clientWidth;
  audio.currentTime = (e.offsetX/width)*audio.duration;
});

volumeSlider.addEventListener("input", e=>audio.volume = e.target.value);

audio.addEventListener("ended", nextSong);

songs.forEach((song,index)=>{
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener("click", ()=>{
    songIndex = index;
    loadSong(song);
    playSong();
  });
  playlist.appendChild(li);
});

function loadSong(song) {
  audio.pause();
  audio.currentTime = 0;

  title.textContent = song.title;
  artist.textContent = song.artist;

  cover.style.opacity = 0;
  cover.classList.remove('pulse');

  setTimeout(() => {
    audio.src = song.src;
    audio.load();
    cover.src = song.cover;
    cover.style.opacity = 1;

    if (isPlaying) {
      playSong();
    }
  }, 250);

  updatePlaylistHighlight();
}

loadSong(songs[songIndex]);
