const h1 = document.querySelector("#timeRemaining");
const centre=document.querySelector('#centre');
function setAlarm() {
  let seconds = Number(document.querySelector("input").value);
  const minutes = String(Math.floor(seconds / 60)).padStart(2,"0");
  const totalSeconds= String(seconds % 60).padStart(2, "0");
  h1.textContent = `Time Remaining: ${minutes}:${totalSeconds}`;
  const timer = setInterval(() => {
      if (seconds <= 0) {
          clearInterval(timer);
          h1.textContent = `Time Remaining: 00:00`;
          playAlarm();
          return;
        }
      seconds--;
      let minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
      let totalSeconds = String((seconds % 60)).padStart(2, "0");
      h1.textContent = `Time Remaining: ${minutes}:${totalSeconds}`;
  }, 1000);
}
h1.addEventListener("click", setAlarm);

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
