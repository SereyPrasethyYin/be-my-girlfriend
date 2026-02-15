
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const message = document.getElementById("message");


yesBtn.addEventListener("click", function() {
    message.innerHTML = "You just made me the happiest person alive! 💖✨";
    message.style.display = "block";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
});


noBtn.addEventListener("mouseover", function() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});
