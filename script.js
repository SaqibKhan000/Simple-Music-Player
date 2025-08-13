let pp = document.querySelector("#play-pause");
let progress = document.querySelector("#progress");
let song = document.querySelector("#song");

song.addEventListener("loadedmetadata", () => {
  progress.max = song.duration;
  progress.value = song.currentTime;
});

function playPause() {
  if (pp.classList.contains("fa-pause")) {
    song.pause();
    pp.classList.add("fa-play");
    pp.classList.remove("fa-pause");
  } else {
      song.play();
      pp.classList.remove("fa-play");
      pp.classList.add("fa-pause");
  }
}

if(song.play()){
    setInterval(() => {
    progress.value = song.currentTime;
    }, 500);
}

progress.onchange = function(){
    song.play();
    song.currentTime = progress.value;
     pp.classList.remove("fa-play");
      pp.classList.add("fa-pause");
}