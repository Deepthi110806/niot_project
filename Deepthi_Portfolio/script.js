/*==========================
Animated Skill Percentage
==========================*/

const numbers = document.querySelectorAll(".number");

if (numbers.length) {
    const targetValues = [90, 85, 80, 75];

    numbers.forEach((number, index) => {
        let start = 0;
        let end = targetValues[index] || 75;
        let speed = 20;

        let counter = setInterval(() => {
            start++;
            number.innerHTML = start + "%";

            if (start >= end) {
                clearInterval(counter);
            }
        }, speed);
    });
}