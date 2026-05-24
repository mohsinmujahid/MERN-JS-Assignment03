// SMART SHOPPING CART SYSTEM

function shoppingCartSystem() {

    var items = ["Shoes", "Shirt", "Watch"];

    var prices = [2500, 1500, 3000];

    var message = "Available Items\n\n";

    for (var i = 0; i < items.length; i++) {

        message += items[i] + " = " + prices[i] + "\n";
    }

    alert(message);

    var total = calculateTotal(prices);

    var tax = total * 0.05;

    var finalAmount = total + tax;

    var deliveryCharges;

    if (finalAmount > 5000) {

        deliveryCharges = 0;
    }
    else {

        deliveryCharges = 200;
    }

    finalAmount += deliveryCharges;

    alert(
        "Total Price: " + total +
        "\nTax: " + tax +
        "\nDelivery Charges: " + deliveryCharges +
        "\nFinal Amount: " + finalAmount
    );
}



function calculateTotal(arr) {

    var sum = 0;

    for (var i = 0; i < arr.length; i++) {

        sum += arr[i];
    }

    return sum;
}

// STUDENT PERFORMANCE SYSTEM

function studentPerformanceSystem() {

    var students = ["Ali", "Ahmed", "Sara", "Ayesha"];

    var marks = [90, 75, 45, 87];

    var result = "Student Results\n\n";

    for (var i = 0; i < students.length; i++) {

        var grade = assignGrade(marks[i]);

        result +=
            students[i] +
            " = " + marks[i] +
            " Marks | Grade: " + grade + "\n";

        if (marks[i] >= 85) {

            result += "Scholarship Eligible\n";
        }

        result += "\n";
    }

    alert(result);
}



function assignGrade(number) {

    if (number >= 80) {

        return "A";
    }
    else if (number >= 60) {

        return "B";
    }
    else if (number >= 50) {

        return "C";
    }
    else {

        return "Fail";
    }
}


// CONTACT SEARCH SYSTEM

function contactSearchSystem() {

    var names = ["Ali", "Ahmed", "Sara", "Ayesha"];

    var numbers = ["11111", "22222", "33333", "44444"
    ];

    var userName = prompt("Enter contact name");

    var found = false;

    for (var i = 0; i < names.length; i++) {

        if (userName.toLowerCase() === names[i].toLowerCase()) {

            found = true;

            alert(
                "Name: " + names[i] +
                "\nPhone Number: " + numbers[i]
            );
        }
    }

    if (found === false) {

        alert("Contact Not Found");
    }
}

// QUIZ APPLICATION

function quizApplication() {

    var questions = [
        "What is the capital of Pakistan?",
        "2 + 2 = ?",
        "JavaScript is used for?"
    ];

    var answers = [
        "Islamabad",
        "4",
        "Web Development"
    ];

    var score = 0;

    for (var i = 0; i < questions.length; i++) {

        var userAnswer = prompt(questions[i]);

        if (
            userAnswer.toLowerCase() ===
            answers[i].toLowerCase()
        ) {

            score++;
        }
    }

    var finalMessage = "Your Score: " + score + " / 3\n\n";

    if (score === 3) {

        finalMessage += "Excellent";
    }
    else if (score === 2) {

        finalMessage += "Good";
    }
    else {

        finalMessage += "Try Again";
    }

    alert(finalMessage);
}


// NUMBER GUESSING GAME

function numberGuessingGame() {

    var randomNumber = Math.floor(Math.random() * 10) + 1;

    var attempts = 3;

    var win = false;

    for (var i = 1; i <= attempts; i++) {

        var userGuess = Number(
            prompt("Attempt " + i + ": Guess number between 1 to 10")
        );

        if (userGuess === randomNumber) {

            win = true;

            alert("You Win");

            break;
        }
        else {

            alert("Wrong Guess");
        }
    }

    if (win === false) {

        alert(
            "Better Luck Next Time" +
            "\nCorrect Number Was: " + randomNumber
        );
    }
}