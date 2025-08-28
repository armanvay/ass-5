// // prat-1 ...
const topCopyCounter = document.getElementById("top-copy-counter");
const bottomCopyButtons = document.querySelectorAll(".bottom-copy-button");
bottomCopyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    let currentCount = parseInt(topCopyCounter.innerText);
    currentCount++;
    topCopyCounter.innerText = currentCount;
  });
});
// part2....
const topLoveCount = document.getElementById("love-count-display");
const bottomLoveIcons = document.querySelectorAll(".love-icon-bottom");
bottomLoveIcons.forEach((icon) => {
  icon.addEventListener("click", () => {
    let currentCount = parseInt(topLoveCount.innerText);
    currentCount = currentCount + 1;
    topLoveCount.innerText = currentCount;
  });
});
// prat3 ...

const coinCountDisplay = document.getElementById("coin-count");
const callHistoryList = document.getElementById("call-history-list");
const allCallButtons = document.querySelectorAll(".call-button");

allCallButtons.forEach((button) => {
  button.addEventListener("click", () => {
    let currentCoins = parseInt(coinCountDisplay.innerText);

    if (currentCoins >= 20) {
      coinCountDisplay.innerText = currentCoins - 20;

      const card = button.closest(".card");
      const phoneNumber = card.querySelector(".phone-number").innerText;
      const currentTime = new Date().toLocaleTimeString();

      const newHistoryItem = document.createElement("li");
      newHistoryItem.innerText = `${phoneNumber} - ${currentTime}`;

      callHistoryList.appendChild(newHistoryItem);
    } else {
      alert("আপনার পর্যাপ্ত ব্যালেন্স নেই!");
    }
  });
});
