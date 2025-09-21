const symbols = ['🍒', '🍋', '🍊', '7️⃣']; // Use 7️⃣ for 777 as requested
const reels = document.querySelectorAll('.reel');
const spinBtn = document.getElementById('spin-btn');
const messageDisplay = document.getElementById('message');

spinBtn.addEventListener('click', spinReels);

function spinReels() {
    // Disable button to prevent multiple clicks
    spinBtn.disabled = true;
    messageDisplay.textContent = 'Spinning...';

    const results = [];
    let spinCount = 0;

    const spinInterval = setInterval(() => {
        // Randomly change reel symbols
        reels.forEach((reel, index) => {
            const randomIndex = Math.floor(Math.random() * symbols.length);
            reel.textContent = symbols[randomIndex];
        });

        spinCount++;
        if (spinCount > 30) { // Stop after 30 "spins"
            clearInterval(spinInterval);
            // Get final results
            reels.forEach((reel, index) => {
                results.push(reel.textContent);
            });
            checkResult(results);
            spinBtn.disabled = false;
        }
    }, 100); // Spin every 100ms
}

function checkResult(results) {
    const [reel1, reel2, reel3] = results;

    if (reel1 === reel2 && reel2 === reel3) {
        if (reel1 === '7️⃣') {
            messageDisplay.textContent = '🎉 JACKPOT! You won the BIG PRIZE! 🎉';
        } else {
            messageDisplay.textContent = '✅ You won!';
        }
    } else {
        messageDisplay.textContent = '❌ Try again!';
    }
}