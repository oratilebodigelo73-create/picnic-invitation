/* ========================= */
/* YOUR WHATSAPP NUMBER */
/* ========================= */


const YOUR_WHATSAPP_NUMBER =
    "27636177447";



/* ========================= */
/* PAGE SWITCHING */
/* ========================= */


function goToPage(pageNumber) {

    // Hide every page

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove("active");

        });


    // Show selected page

    document
        .getElementById("page" + pageNumber)
        .classList.add("active");

}



/* ========================= */
/* YES BUTTON */
/* ========================= */


function sayYes() {

    const yesBtn =
        document.getElementById("yesBtn");

    const yesMessage =
        document.getElementById("yesMessage");


    // Prevent another click
    yesBtn.disabled = true;


    // Small button reaction
    yesBtn.classList.add("clicked");


    // Hide the other button
    const maybeBtn =
        document.getElementById("maybeBtn");

    maybeBtn.style.opacity = "0";


    // Little message
    yesMessage.innerHTML =
        "okay... ❤️";

    yesMessage.classList.add("show");


    // Give the message a moment
    setTimeout(() => {

        createHeartBurst(yesBtn);

    }, 500);


    // Move to page 3
    setTimeout(() => {

        goToPage(3);

    }, 2200);

}



/* ========================= */
/* CREATE HEART */
/* ========================= */


function createHeartBurst(button) {

    const rect =
        button.getBoundingClientRect();


    const centerX =
        rect.left + rect.width / 2;


    const centerY =
        rect.top + rect.height / 2;


    for (let i = 0; i < 45; i++) {

        const heart =
            document.createElement("div");


        heart.classList.add("heart");


        heart.innerHTML =
            Math.random() > 0.5
                ? "♥"
                : "♡";


        heart.style.left =
            centerX + "px";


        heart.style.top =
            centerY + "px";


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


        setTimeout(() => {

            heart.remove();

        }, 1800);

    }

}



/* ========================= */
/* DATE CONFIRMATION */
/* ========================= */


let selectedDate = null;


function selectDate(button, date) {

    // Remember which date she picked
    selectedDate = date;


    // Remove selection from every date
    document
        .querySelectorAll(".date-option")
        .forEach(option => {

            option.classList.remove("selected");

        });


    // Highlight the selected date
    button.classList.add("selected");


    // Enable confirmation button
    document
        .getElementById("confirmDateBtn")
        .disabled = false;

}

function confirmDate() {

    if (!selectedDate) {

        return;

    }


    document.getElementById(
        "finalMessage"
    ).innerHTML = `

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


    setTimeout(() => {

        sendToWhatsApp(selectedDate);

    }, 1800);

}


/* ========================= */
/* WHATSAPP */
/* ========================= */


function sendToWhatsApp(date) {

    const message =
        `Hey 😂 looks like we're doing this.

    const whatsappURL =
        "https://wa.me/" +
        YOUR_WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.location.href = whatsappURL;
}



/* ========================= */
/* MAYBE BUTTON */
/* ========================= */


const maybeBtn =
    document.getElementById(
        "maybeBtn"
    );


maybeBtn.addEventListener(
    "mouseover",
    moveMaybe
);


maybeBtn.addEventListener(
    "touchstart",
    moveMaybe
);



function moveMaybe() {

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


    maybeBtn.style.position =
        "fixed";


    maybeBtn.style.left =
        randomX + "px";


    maybeBtn.style.top =
        randomY + "px";

}