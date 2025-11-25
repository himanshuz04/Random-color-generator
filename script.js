function getRandomHexColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

document.getElementById("generate").addEventListener("click", function () {
    const color = getRandomHexColor();
    document.getElementById("output-text").textContent = color;
    document.body.style.backgroundColor = color;
});

// Copy button click
document.getElementById("copy-btn").addEventListener("click", function () {
    const colorText = document.getElementById("output-text").textContent;

    // Clipboard API (works in localhost or https)
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(colorText)
            // .then(() => alert("Copied: " + colorText));
    } 
    else {
        // Fallback for file:// pages
        const tempInput = document.createElement("input");
        tempInput.value = colorText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        tempInput.remove();
        // alert("Copied: " + colorText);
    }
});
