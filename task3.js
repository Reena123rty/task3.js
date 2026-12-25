
// Q1. Create an array of states in India and remove all names starting with vowels using array.filter.

let states = ["Madhya Pradesh", "Andhra Pradesh", "Uttar Pradesh", "Odisha", "Bihar", "Assam", "Gujarat", "Haryana", "Rajasthan", "Uttarakhand"];

let result1 = states.filter(state =>
    !["A", "E", "I", "O", "U"].includes(state[0].toUpperCase())
);

console.log(result1);


// Q2. Reverse the words of a sentence.

let str = "I love my India";

let result2 = str.split(" ").reverse().join(" ");

console.log(result2);


// Q3. Replace INDIA with INDONESIA using array.splice.

let string = "INDIA";
let arr = string.split("");

arr.splice(3, 1, "O", "N", "E", "S");

console.log(arr.join(""));


// Q4. Count the number of consonants and vowels in a string of minimum 20 characters.

let text = "JavaScript Programming Language";
let vowels = 0;
let consonants = 0;

for (let char of text.toLowerCase()) {
    if (char >= "a" && char <= "z") {
        if ("aeiou".includes(char)) {
            vowels++;
        } else {
            consonants++;
        }
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);


// Q5. Write a function to replace a wrong word with a correct word using string.replace.

function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}

console.log(correctfn("I love Java", "Java", "JavaScript"));


// Q6. Return numbers greater than 5 using array.filter.

let inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];

let result6 = inputArr.filter(num => num > 5);

console.log(result6);


// Q7. Find the average score of each student using array.map and array.reduce.

const students = [
    { name: "Ram", scores: [80, 70, 60] },
    { name: "Mohan", scores: [80, 70, 90] },
    { name: "Sai", scores: [60, 70, 80] },
    { name: "Hemang", scores: [90, 90, 80, 80] }
];

const result7 = students.map(student => {
    let total = student.scores.reduce((sum, score) => sum + score, 0);

    return {
        name: student.name,
        average: total / student.scores.length
    };
});

console.log(result7);


// Q8. Find the repeated sum of digits until only a single digit remains.

function sumOfDigits(num) {
    num = Math.abs(Math.trunc(num));

    while (num >= 10) {
        let sum = 0;

        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }

        num = sum;
    }

    return num;
}

console.log(sumOfDigits(456));


// Q9. Write a function to count the number of words in a paragraph.

function countWords(paragraph) {
    if (paragraph.trim() === "") {
        return 0;
    }

    return paragraph.trim().split(/\s+/).length;
}

console.log(countWords("I love learning JavaScript programming"));


// Q10. Write a function to reverse a string.

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("Hello"));


// Q11. Find the average marks of each student using array and object methods.

const studentMarks = [
    {
        student1: {
            subject1: 44,
            subject2: 56,
            subject3: 87,
            subject4: 97,
            subject5: 37
        }
    },
    {
        student2: {
            subject1: 44,
            subject2: 56,
            subject3: 87,
            subject4: 97,
            subject5: 37
        }
    },
    {
        student3: {
            subject1: 44,
            subject2: 56,
            subject3: 87,
            subject4: 97,
            subject5: 37
        }
    }
];

const result11 = studentMarks.map(student => {
    let name = Object.keys(student)[0];
    let marks = Object.values(student[name]);

    let total = marks.reduce((sum, mark) => sum + mark, 0);

    return {
        [name]: {
            average: total / marks.length
        }
    };
});

console.log(result11);
