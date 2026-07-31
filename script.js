function checkPassword() {
    var password = document.getElementById("passwordInput").value;

    if (password === "1/8/2003") {
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        document.getElementById("error").innerHTML = "Wrong password!";
    }
}
document.getElementById("btn").addEventListener("click", function () {
    let count = 3;
    let countdown = document.getElementById("countdown");

    countdown.style.display = "block";
    countdown.innerHTML = count;

    let timer = setInterval(function () {

        count--;

        if (count > 0) {
            countdown.innerHTML = count;
        } else {
            clearInterval(timer);

            countdown.innerHTML = "🎉 Surprise!";

            setTimeout(function () {
                countdown.style.display = "none";

                document.getElementById("surpriseImg").style.display = "block";
                document.getElementById("nextBtn").style.display = "inline-block";

            }, 1000);
        }

    }, 1000);

});
document.getElementById("nextBtn").addEventListener("click", function () {


    document.getElementById("cake").style.display = "block";

     document.getElementById("question").style.display = "block";
});

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", function () {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 400 + "px";
    noBtn.style.top = Math.random() * 400 + "px";
});
document.getElementById("yesBtn").addEventListener("click", function () {
    document.getElementById("letter").style.display = "block";
    alert("Yes button clicked");
    document.querySelector(".ending").style.display = "block";
});

document.getElementById("envelope").addEventListener("click", function () {

    document.getElementById("envelope").style.display = "none";

    document.getElementById("message").style.display = "block";

    document.getElementById("music").play();

    confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: 0.6 }
    });

});

