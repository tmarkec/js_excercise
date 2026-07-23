let counter = 0;

const counterDisplay = document.getElementById("counter");

const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateCounter() {
    counterDisplay.innerText = count;
}

increaseBtn.addEventListener("click", function () {
    counter =+ 1;
    updateCounter();
});

decreaseBtn.addEventListener("click", function () {
    counter--;
    updateCounter;
});

resetBtn.addEventListener("click", function () {
    counter == 0;
    updateCounter();
});

updateCounter();