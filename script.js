function nextPage() {
    document.getElementById("page1").classList.add("hidden");
    document.getElementById("page2").classList.remove("hidden");
}

function nextPage2() {
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page3").classList.remove("hidden");
}

function nextPage3() {
    document.getElementById("page3").classList.add("hidden");
    document.getElementById("page4").classList.remove("hidden");
    startCountdown();
}

function startCountdown() {
    let count = 5;
    const countdownElement = document.getElementById("countdown");
    countdownElement.textContent = count;
    const interval = setInterval(() => {
        count--;
        countdownElement.textContent = count;
        if (count <= 0) {
            clearInterval(interval);
            nextPage4();
        }
    }, 1000);
}

function nextPage4() {
    document.getElementById("page4").classList.add("hidden");
    document.getElementById("final").classList.remove("hidden");
}

// NO button moving effect 😈
const noBtn = document.getElementById("noBtn");
if (noBtn) {
    noBtn.addEventListener("mouseover", () => {
        noBtn.style.position = "absolute";
        noBtn.style.left = Math.random() * 80 + "%";
        noBtn.style.top = Math.random() * 80 + "%";
    });
}

const noBtn2 = document.getElementById("noBtn2");
if (noBtn2) {
    noBtn2.addEventListener("mouseover", () => {
        noBtn2.style.position = "absolute";
        noBtn2.style.left = Math.random() * 80 + "%";
        noBtn2.style.top = Math.random() * 80 + "%";
    });
}