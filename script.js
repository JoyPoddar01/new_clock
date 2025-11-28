function updateClock() {
  const now = new Date();
  document.getElementById('clock').innerText = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

let timer;
function startTimer() {
  let min = parseInt(document.getElementById("timerMinutes").value) || 0;
  let sec = parseInt(document.getElementById("timerSeconds").value) || 0;
  let total = min * 60 + sec;

  clearInterval(timer);
  timer = setInterval(() => {
    if (total <= 0) {
      clearInterval(timer);
      document.getElementById('timerDisplay').innerText = "Time's up!";
      document.getElementById('alarmSound').play();
    } else {
      total--;
      document.getElementById('timerDisplay').innerText = Math.floor(total/60)+":"+ (total%60);
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  document.getElementById("timerDisplay").innerText = "";
}

let alarmSet = null;
function setAlarm() {
  const alarmValue = document.getElementById("alarmTime").value;
  if (!alarmValue) return;

  alarmSet = alarmValue;
  document.getElementById("alarmStatus").innerText = "Alarm set for: " + alarmValue;

  setInterval(() => {
    const now = new Date();
    let hh = now.getHours().toString().padStart(2,'0');
    let mm = now.getMinutes().toString().padStart(2,'0');
    if (alarmSet === hh + ":" + mm) {
      document.getElementById("alarmSound").play();
      document.getElementById("alarmStatus").innerText = "Alarm Ringing!";
      alarmSet = null;
    }
  }, 1000);
}
