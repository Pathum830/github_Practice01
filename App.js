// Show alert message
function showMessage() {
    alert("Hello! Your JavaScript is working 🎉");
}

// Change text content
function changeText() {
    document.getElementById("text").innerHTML = "Text changed successfully!";
}

// Change background color randomly
function changeColor() {
    const colors = ["#271F1F", "#333", "#444", "#555", "#000"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}