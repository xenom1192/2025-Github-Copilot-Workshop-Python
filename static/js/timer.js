

let timerInterval = null;
let mode = 'work'; // 'work', 'short', 'long'
let timeLeft = 25 * 60;
let totalTime = 25 * 60;
let pomodoroCount = 0;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const workBtn = document.getElementById('work-mode');
const shortBreakBtn = document.getElementById('short-break-mode');
const longBreakBtn = document.getElementById('long-break-mode');
const progressBar = document.getElementById('progress');
const countDisplay = document.getElementById('count');

function setMode(newMode) {
	stopTimer();
	mode = newMode;
	if (mode === 'work') {
		timeLeft = 25 * 60;
		totalTime = 25 * 60;
	} else if (mode === 'short') {
		timeLeft = 5 * 60;
		totalTime = 5 * 60;
	} else if (mode === 'long') {
		timeLeft = 15 * 60;
		totalTime = 15 * 60;
	}
	updateDisplay();
	updateProgress();
}

function updateDisplay() {
	const min = String(Math.floor(timeLeft / 60)).padStart(2, '0');
	const sec = String(timeLeft % 60).padStart(2, '0');
	timerDisplay.textContent = `${min}:${sec}`;
}

function updateProgress() {
	const percent = 100 - Math.floor((timeLeft / totalTime) * 100);
	progressBar.style.width = percent + '%';
}

function startTimer() {
	if (timerInterval) return;
	timerInterval = setInterval(() => {
		if (timeLeft > 0) {
			timeLeft--;
			updateDisplay();
			updateProgress();
		} else {
			clearInterval(timerInterval);
			timerInterval = null;
			alert('タイマー終了！');
			if (mode === 'work') {
				pomodoroCount++;
				countDisplay.textContent = pomodoroCount;
			}
		}
	}, 1000);
}

function stopTimer() {
	if (timerInterval) {
		clearInterval(timerInterval);
		timerInterval = null;
	}
}

function resetTimer() {
	stopTimer();
	timeLeft = totalTime;
	updateDisplay();
	updateProgress();
}

workBtn.addEventListener('click', () => setMode('work'));
shortBreakBtn.addEventListener('click', () => setMode('short'));
longBreakBtn.addEventListener('click', () => setMode('long'));
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

updateDisplay();
updateProgress();
countDisplay.textContent = pomodoroCount;
