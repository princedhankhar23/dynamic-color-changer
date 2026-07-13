const container = document.querySelector(".container");
const redButton = document.getElementById("red");
const greenButton = document.getElementById("green");
const blueButton = document.getElementById("blue");
const blackButton = document.getElementById("black");

function changeColor(color) {
    document.body.style.backgroundColor = color;

    if (color === "black") {
        document.body.style.color = "white";
    } else {
        document.body.style.color = "black";
    }
}

redButton.addEventListener("click", function() {
    changeColor("red");
});

greenButton.addEventListener("click", function() {
    changeColor("green");
});

blueButton.addEventListener("click", function() {
    changeColor("blue");
});

blackButton.addEventListener("click", function() {
    changeColor("black");
});
