const countdown = document.getElementById("countdown");

// Birthday: 21 October 2026 at 00:00
const birthday = new Date("October 21, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = birthday - now;

    if (distance <= 0) {
        countdown.innerHTML = "🎉 HAPPY 18TH BIRTHDAY, OLANIYAN DAVID! 🎉";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );
    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );
    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    countdown.innerHTML = `
        <div>${days} Days</div>
        <div>${hours} Hours</div>
        <div>${minutes} Minutes</div>
        <div>${seconds} Seconds</div>
    `;
}

updateCountdown();
setInterval(updateCountdown, 1000);