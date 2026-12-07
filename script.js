function verif(value) {
    document.getElementById("res").value += value;
    document.getElementById("res").style.fontWeight = "bold";
    document.getElementById("res").style.fontFamily = "cursive";
}

function reset() {
    document.getElementById("res").value = "";
}

function calcul() {
    ch = document.getElementById("res").value;
    x = ch.length;

    l = ch.indexOf("+");
    if (l === -1) {
        l = ch.indexOf("-");
    }
    if (l === -1) {
        l = ch.indexOf("/");
    }
    if (l === -1) {
        l = ch.indexOf("*");
    }

    ch1 = ch.substring(0, l);
    ch2 = ch.substring(l + 1, x);

    if (l !== -1 && verif1(ch1) && verif1(ch2) && ch1!=="" && ch2!=="") {
        num1 = Number(ch.substring(0, l));
        num2 = Number(ch.substring(l + 1, x));

        if (ch.charAt(l) === "+") {
            RES = num1 + num2;
        } else if (ch.charAt(l) === "-") {
            RES = num1 - num2;
        } else if (ch.charAt(l) === "*") {
            RES = num1 * num2;
        } else if (num2 === 0) {
            RES = "Error";
        } else if (ch.charAt(l) === "/") {
            RES = num1 / num2;
        }
        document.getElementById("res").value = RES;
        document.getElementById("res").style.fontWeight = "bold";
        document.getElementById("res").style.fontFamily = "cursive";
    } else {
        document.getElementById("res").value = "Error";
    }
}

function verif1(ch) {
    m = ch.length;
    test = true;
    i = 0;
    while (test && i < m) {
        if (isNaN(ch[i])) {
            test = false;
        }
        i = i + 1;
    }
    return test;
}
