// Birthday Surprise Password

const secretPassword = "2000";

function unlockSurprise() {

    const enteredPassword =
        document.getElementById("password").value;

    const message =
        document.getElementById("message");

    if (enteredPassword === secretPassword) {

        document.querySelector(".birthday-card").style.display = "none";

        document.getElementById("surprise").classList.remove("hidden");

    } else {

        message.innerHTML = "Oops! Wrong Password. Try Again! 💗";

    }
}