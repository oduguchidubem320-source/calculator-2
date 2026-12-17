
const display = document.getElementById("display");

const buttons = document.querySelectorAll(".calculator button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.textContent;

        if (
            button.classList.contains("number_btn") ||
            button.classList.contains("seventh_btn") ||
            button.classList.contains("eighth_btn") ||
            button.classList.contains("ninth_btn") ||
            button.classList.contains("tenth_btn") ||
            button.classList.contains("plus_btn") ||
            button.classList.contains("minus_btn") ||
            button.classList.contains("left_paren_btn") ||
            button.classList.contains("right_paren_btn")
        ) {

            display.value += value;

        }

    });

});
