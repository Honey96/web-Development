
function calculate(operator) {

    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("result").innerHTML =
        "Please enter both numbers";
        return;
    }

    let result;

    if (operator == '+') {
        result = a + b;
    }
    else if (operator == '-') {
        result = a - b;
    }
    else if (operator == '*') {
        result = a * b;
    }
    else if (operator == '/') {
        if (b == 0) {
            document.getElementById("result").innerHTML =
            "Cannot divide by zero";
            return;
        }
        result = a / b;
    }

    document.getElementById("result").innerHTML =
    "Result: " + result;
}
