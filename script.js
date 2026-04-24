const data = {
    wedding: {
        date: "2026-05-07",
        map: "https://www.google.com/maps/place/SR+PRIDE+CONVENTION+HALL/@16.8826806,79.6923539,793m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a3523aa19d076af:0x6f12a898f48c0a2e!8m2!3d16.8826755!4d79.6949288!16s%2Fg%2F11fjz_z92l?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D",
        img: "img2.jpeg"
    },
    reception: {
        date: "2026-05-08",
        map: "https://www.google.com/maps/place/V+Convention+Halls,+Tiruvuru/@17.1015648,80.6114884,792m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a3433976928ec4f:0x396be8310956bb52!8m2!3d17.1015597!4d80.6140633!16s%2Fg%2F11ll7ydn5f?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D",
        img: "img3-1.JPG"
    }
};

// SET DATA
document.getElementById("wedmap").href = data.wedding.map;
document.getElementById("recmap").href = data.reception.map;

document.getElementById("wedimg").src = data.wedding.img;
document.getElementById("recimg").src = data.reception.img;

// COUNTDOWN
function createBoxes(id, date) {
    const el = document.getElementById(id);
    const now = new Date();
    const event = new Date(date);
    const diff = event - now;

    if (diff <= 0) {
        el.innerHTML = "Started 🎉";
        return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    el.innerHTML = `
        <div class="time-box">${d}<br>Days</div>
        <div class="time-box">${h}<br>Hrs</div>
        <div class="time-box">${m}<br>Min</div>
        <div class="time-box">${s}<br>Sec</div>
    `;
}

// UPDATE EVERY SECOND
setInterval(() => {
    createBoxes("wedcount", data.wedding.date);
    createBoxes("reccount", data.reception.date);
}, 1000);

// SCROLL ANIMATION
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        if (card.getBoundingClientRect().top < window.innerHeight - 100) {
            card.classList.add("show");
        }
    });
});