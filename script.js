const YOUR_WHATSAPP_NUMBER = "27636177447";


/* =====================================================
   PAGE SWITCHING
===================================================== */

window.goToPage = function (pageNumber) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById("page" + pageNumber);

    if (targetPage) {
        targetPage.classList.add("active");
    }
};


/* =====================================================
   YES BUTTON
===================================================== */

window.sayYes = function () {

    const yesBtn = document.getElementById("yesBtn");
    const yesMessage = document.getElementById("yesMessage");
    const maybeBtn = document.getElementById("maybeBtn");

    if (!yesBtn) {
        return;
    }

    // Prevent another click
    yesBtn.disabled = true;

    // Small button reaction
    yesBtn.classList.add("clicked");

    // Hide the Maybe button
    if (maybeBtn) {
        maybeBtn.style.opacity = "0";
        maybeBtn.style.pointerEvents = "none";
    }

    // Show the little message
    if (yesMessage) {
        yesMessage.innerHTML = "okay... ❤️";
        yesMessage.classList.add("show");
    }

    // Create heart burst
    setTimeout(function () {
        createHeartBurst(yesBtn);
    }, 500);

    // Move to Page 3
    setTimeout(function () {
        goToPage(3);
    }, 2200);
};


/* =====================================================
   HEART BURST
===================================================== */

function createHeartBurst(button) {

    if (!button) {
        return;
    }

    const rect = button.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 45; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML =
            Math.random() > 0.5 ? "♥" : "♡";

        heart.style.left = centerX + "px";
        heart.style.top = centerY + "px";

        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            100 + Math.random() * 220;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;

        heart.style.setProperty(
            "--x",
            x + "px"
        );

        heart.style.setProperty(
            "--y",
            y + "px"
        );

        heart.style.setProperty(
            "--rotation",
            (Math.random() * 60 - 30) + "deg"
        );

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 1800);
    }
}


/* =====================================================
   DATE SELECTION
===================================================== */

let selectedDate = null;


window.selectDate = function (button, date) {

    // Remember selected date
    selectedDate = date;

    // Remove selection from all date buttons
    document
        .querySelectorAll(".date-option")
        .forEach(function (option) {

            option.classList.remove("selected");

        });

    // Highlight selected date
    if (button) {
        button.classList.add("selected");
    }

    // Enable confirmation button
    const confirmDateBtn =
        document.getElementById("confirmDateBtn");

    if (confirmDateBtn) {
        confirmDateBtn.disabled = false;
    }
};


/* =====================================================
   CONFIRM DATE
===================================================== */

window.confirmDate = function () {

    // Don't continue without a date
    if (!selectedDate) {
        return;
    }

    const finalMessage =
        document.getElementById("finalMessage");

    if (finalMessage) {

        finalMessage.innerHTML = `

            <p>
                <strong>${selectedDate}</strong>
            </p>

            <p>
                Perfect ❤️
            </p>

            <p>
                I'll see you then.
            </p>

        `;
    }

    // Send WhatsApp message after a short delay
    setTimeout(function () {

        sendToWhatsApp(selectedDate);

    }, 1800);
};


/* =====================================================
   WHATSAPP
===================================================== */

function sendToWhatsApp(date) {

    const message =
        `Hey 😂 looks like we're doing this`;

    const whatsappURL =
        "https://wa.me/" +
        YOUR_WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.location.href = whatsappURL;
}


/* =====================================================
   MAYBE BUTTON
===================================================== */

function moveMaybe() {

    const maybeBtn =
        document.getElementById("maybeBtn");

    if (!maybeBtn) {
        return;
    }

    const buttonWidth =
        maybeBtn.offsetWidth;

    const buttonHeight =
        maybeBtn.offsetHeight;

    const maxX =
        window.innerWidth -
        buttonWidth -
        20;

    const maxY =
        window.innerHeight -
        buttonHeight -
        20;

    const randomX =
        Math.max(
            20,
            Math.random() * maxX
        );

    const randomY =
        Math.max(
            20,
            Math.random() * maxY
        );

    maybeBtn.style.position = "fixed";

    maybeBtn.style.left =
        randomX + "px";

    maybeBtn.style.top =
        randomY + "px";
}


/* =====================================================
   INITIALIZE MAYBE BUTTON
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const maybeBtn =
            document.getElementById("maybeBtn");

        if (!maybeBtn) {
            return;
        }

        maybeBtn.addEventListener(
            "mouseover",
            moveMaybe
        );

        maybeBtn.addEventListener(
            "touchstart",
            moveMaybe
        );

    }
);
