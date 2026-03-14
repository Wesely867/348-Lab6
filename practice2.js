
function changeColor() {
    let red = document.getElementById("Red").value;
    let green = document.getElementById("Green").value;
    let blue = document.getElementById("Blue").value;

    let paragraph = document.getElementById("text");

    paragraph.style.color = "rgb(" + red + "," + green + "," + blue + ")";
}

function changeWidth() {
    let width = document.getElementById("Width").value;

    let paragraph = document.getElementById("text");

    paragraph.style.borderWidth = width + "px";
}