const names = [
    "Asiya",
    "Jemila",
    "Martha",
    "Deborah",
    [
        "Oxblood",
        "blue",
        "pink",
        "army-green",
        [
            1,
            2,
            8,
            0,
            true
        ]
    ]
]
// // console.log(names)

// // console.log(names[0])
// // console.log(names.length)
// // console.log(names[4])
// // console.log(names[3][2])
// console.log(names[4][4][3])

const letters = ['w', 'y', 's', 'a', undefined]
const name = "Constantine"
//  console.log(name.split())
//  console.log(name.split(""))

let sentence = `Obi is a boy`
//  console.log(sentence.split())
//  console.log(sentence.split(""))
//  console.log(sentence.split(" "))

//  const ip = "192.168.1.1"
//  console.log(ip.split("."))

//  const random = "Wasila-is-using-a-charger"
//  console.log(random.split("-"))


//  COMBINING ARRAYS AND LOOPS

// Challenge 1 - Print an array of numbers from 1 to 50

let numbers = []

for (let i = 1; i <= 50; i++) {
    //This is what you can change
    numbers.unshift(i) 
}

console.log(numbers)

//Challenge 2 - 50-1

// let counter = 1

// do {
//     numbers.push(counter)
//     counter += 1
// } while (counter <= 50)


// let counter = 1
// while (counter <= 50) {
//     numbers.push(counter)
//     counter++
// }


// // console.log(numbers)
// const jointNumbers = numbers.join(".")
// // console.log(jointNumbers)
// const splitNumbers = jointNumbers.split(".")
// // console.log(splitNumbers)

