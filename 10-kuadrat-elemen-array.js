const hasil = [];

function kuadratArray(inputArray) {
    for (let i = 0; i < inputArray.length; i++) {
      hasil.push(inputArray[i]*inputArray[i]); 
    }
}

return hasil;

console.log(kuadratArray([1, 2, 3, 4]));

console.log(kuadratArray([10, 20, 25, 30]));

console.log(kuadratArray([0, 0.1, 0.2, 0.4]));
