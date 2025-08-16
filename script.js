
let h1 = document.querySelector("h1");
window.addEventListener("keydown", function (keytest) {

if (keytest.key === " ") { 
h1.textContent = keytest.code;
} else {
h1.textContent = keytest.key;
}
});
