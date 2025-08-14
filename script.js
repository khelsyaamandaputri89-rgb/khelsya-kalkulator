function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay(value) {
    document.getElementById("display").value = "";
}

function calculate() {
    const display = document.getElementById("display")
    try {
        display.value = eval(display.value)
    } catch {
        display.value = "error";
    }
}


