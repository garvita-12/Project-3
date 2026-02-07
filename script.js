// PAUSE-PLAY
const playBtn = document.querySelector(".fa-circle-pause"); // select the play button
let isPlaying = false;

playBtn.addEventListener("click", () => {
  if (isPlaying) {
    playBtn.classList.replace("fa-circle-play", "fa-circle-pause");
    console.log("Music paused");
  } else {
    playBtn.classList.replace("fa-circle-pause", "fa-circle-play");
    console.log("Music playing");
  }
  isPlaying = !isPlaying;
});
// PAUSE-PLAY COLOR
const pseBtn = document.querySelector(".pse-btn i");

pseBtn.addEventListener("click", () => {
  pseBtn.classList.toggle("active");
});
// SHUFFLE COLOR
const shuffleBtn = document.querySelector(".shuffle-btn i");

shuffleBtn.addEventListener("click", () => {
  shuffleBtn.classList.toggle("active");
});
// BACK BTN COLOR
const bckBtn = document.querySelector(".bck-btn i");

bckBtn.addEventListener("click", () => {
  bckBtn.classList.toggle("active");
});
// FORWARD BTN COLOR
const frdBtn = document.querySelector(".frd-btn i");

frdBtn.addEventListener("click", () => {
  frdBtn.classList.toggle("active");
});
// REPLAY BTN COLOR
const rplyBtn = document.querySelector(".rply-btn i");

rplyBtn.addEventListener("click", () => {
  rplyBtn.classList.toggle("active");
});

// STACK BTN COLOR
const stckBtn = document.querySelector(".stck-btn i");

stckBtn.addEventListener("click", () => {
  stckBtn.classList.toggle("active");
});
// COMPUTER  BTN COLOR
const cmpBtn = document.querySelector(".cmp-btn i");

cmpBtn.addEventListener("click", () => {
  cmpBtn.classList.toggle("active");
});
// RESIZE BTN COLOR
const rseBtn = document.querySelector(".rse-btn i");

rseBtn.addEventListener("click", () => {
  rseBtn.classList.toggle("active");
});

const volumeSlider = document.querySelector('.volume input');

volumeSlider.addEventListener('input', (e) => {
  console.log(`Volume: ${e.target.value}`);
});
