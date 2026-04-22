/**
 * CHALLENGE - CREATE GRADE CHECKER FUNCTION
 * 
 * The function should request for a score, and then give the corresponding grade
 * 
 * Grades
 * A - 70 and above
 * B - 60 to 69
 * C - 50 to 59
 * D - 40 to 49
 * F - 0 to 39
 * 
 * STEPS
 * 1. Get score from user
 * 2. Check if score entered is valid
 * 3. Grade based on score
 * 
 */

function checker() {
    //  1. Get score from user
    let score = prompt("Please enter a score between 0 and 100")
    score = parseFloat(score)

    //  2. Check if score entered is valid
    let isValid;
    if (score >= 0 && score <= 100) {
        isValid = true
    } else {
        isValid = false
    }

    //   3. Grade based on score
    if (isValid) {
        if (score >= 70) {
            alert("Congratulations, you got an A")
        } else if (score >= 60 && score < 70) {
            alert("You got a B.  Welldone")
        } else if (score >= 50 && score < 60) {
            alert("You got a C")
        } else if (score >= 40 && score < 50) {
            alert("You escaped - D")
        } else {
            alert("You don fail o, try again next term")
        }
    } else {
        alert("You entered an invalid number")
    }
}

// checker()


function checkerWithSwitch() {
    //  1. Get score from user
    let score = prompt("Please enter a score between 0 and 100")
    score = parseFloat(score)

    //  2. Check if score entered is valid
    let isValid;
    if (score >= 0 && score <= 100) {
        isValid = true
    } else {
        isValid = false
    }

    //   3. Grade based on score
    if (isValid) {
        switch (true) {
            case (score >= 70):
                alert("Congratulations, you got an A")
                break;

            case (score >= 60 && score < 70):
                alert("You got a B.  Welldone")
                break;

            case (score >= 50 && score < 60):
                alert("You got a C")
                break;

            case (score >= 40 && score < 50):
                alert("You escaped - D")
                break;

            default:
                alert("You don fail o, try again next term")
        }
    } else {
        alert("You entered an invalid number")
    }
}

checkerWithSwitch()

// let number = prompt("Enter a number between 1 and 5")
// number = parseFloat(number)

// switch (number) {
//     case 1:
//         alert("You pressed 1")
//         break;

//     case 2:
//         alert("You pressed 2")
//         break;

//     case 3:
//         alert("You pressed 3")
//         break;

//     case 4:
//         alert("You pressed 4")
//         break;

//     case 5:
//         alert("You pressed 5")
//         break;

//     default:
//         alert("You entered an out of range number")

// }