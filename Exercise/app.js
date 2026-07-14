let count = 2;

function increase() {
    count *= 2;
    document.getElementById("count").innerText = count;
}

function resetCount() {
    count = 2;
    document.getElementById("count").innerText = count;
}   