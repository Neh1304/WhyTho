function startEcho() {
    const input = document.getElementById("mysticInput").value.trim();
    const output = document.getElementById("outputBox");

    if (!input) {
        output.textContent = "The Echo requires your voice... try typing something!";
        return;
    }

    output.innerHTML = "🔮 Echo is listening";
    let dots = 0;
    const interval = setInterval(() => {
        dots = (dots + 1) % 4;
        output.innerHTML = "🔮 Echo is listening" + ".".repeat(dots);
    }, 500);

    setTimeout(() => {
        clearInterval(interval);
        output.innerHTML = `✨ The Echo says: "${input}" ✨`;
    }, 3000); // 3 second "mystical buffering"
}
