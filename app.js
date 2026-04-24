function fizzBuzz(n) {
  if (!Number.isInteger(n) || n < 1 || n >= 100) {
    console.error("Error");
    return;
  }

  for (let i = 1; i <= n; i++) {
    const remainderBy3 = i % 3;
    const remainderBy5 = i % 5;

    if (remainderBy3 === 0 && remainderBy5 === 0) {
      console.log("FizzBuzz");
    } else if (remainderBy3 === 0) {
      console.log("Fizz");
    } else if (remainderBy5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}
// Example Integer
//     n=0 'error' less then 1
//     n=100 'error' parameter is set to less than 100
//     n=10 console.log will print following
//     1
//     2
//     Fizz
//     4
//     Buzz
//     Fizz
//     7
//     8
//     Fizz
//     Buzz

function letterOccurrence(word) {
  try {
    if (typeof word !== "string") {
      console.log("Error");
      return;
    }

    const counts = {};
    const lower = word.toLowerCase();

    for (let char of lower) {
      if (!/[a-z]/.test(char)) {
        console.log("Error");
        return;
      }

      counts[char] = (counts[char] || 0) + 1;
    }

    for (let letter in counts) {
      console.log(letter + counts[letter]);
    }
  } catch (e) {
    console.log("Error");
  }
}
// Example String
//     word=123 'error' parameter is not a string
//     word='hello world' 'error' parameter contains non-alphabetic character space
//     word='hello' console.log will print following
//     h1
//     e1
//     l2
//     o1
