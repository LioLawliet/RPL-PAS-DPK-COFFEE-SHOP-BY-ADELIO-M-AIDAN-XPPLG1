/** @param {HTMLButtonElement} btn */

function Order(btn) {
    let button = btn.innerText;

    btn.innerText = "✔ Added"
    btn.style.backgroundColor = "rgb(138, 240, 174)"
    btn.style.color = "rgb(28, 116, 59)"
    btn.style.width = "65px"

    setTimeout(() => {
        btn.innerText = button
        btn.style.background = "";
        btn.style.color = "";
        btn.style.width = "";

    }, 2000);
}

function OrderO(btn) {
    let button = btn.innerText;

    btn.innerText = "✔ Added"
    btn.style.backgroundColor = "rgb(138, 240, 174)"
    btn.style.color = "rgb(28, 116, 59)"
    btn.style.width = "75px"

    setTimeout(() => {
        btn.innerText = button
        btn.style.background = "";
        btn.style.color = "";
        btn.style.width = "";

    }, 2000);
}