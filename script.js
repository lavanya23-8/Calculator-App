const display = document.getElementById('display');
const themeSwitch = document.getElementById('themeSwitch');

/* Theme Toggle */
themeSwitch.addEventListener('change', () => {
    document.body.classList.toggle('dark');
});

/* Calculator Functions */
function appendValue(value) {
    if(display.value === "0" && value !== ".") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
        setTimeout(() => display.value = '', 1000);
    }
}
