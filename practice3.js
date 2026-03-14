const userInput1 = document.getElementById('password1');
const userInput2 = document.getElementById('password2');


userInput1.addEventListener('input', verify);

function verify() {

    const para = document.getElementById("verificationParagraph");
    if (userInput1.value.length < 8 ) {
        para.innerHTML="Password not long enough";
    }
    else if (userInput1.value != userInput2.value) {
        para.innerHTML="Passwords don't match";
    }
    else {
        para.innerHTML="Passwords match!";
    }
}