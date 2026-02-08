let seconds = 10;
let timer = setInterval(() => {
    document.getElementById("timer").textContent = seconds;
    if (seconds <= 0) {
        clearInterval(timer);
        document.getElementById("timer").textContent = "HẾT GIỜ!";
    }
    seconds--;
}, 1000);