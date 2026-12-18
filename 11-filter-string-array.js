const arrayBaru = [];

function ambilString(arrayInput) {
    for (let i = 0; i <= arrayInput.length; i++) {
        const elemen = arrayInput[i];
    if (typeof elemen === "string") {
        arrayBaru.push(elemen);
    }
    }

}
return arrayBaru;

console.log(ambilString([1, 2, true, "aku string", null, "juga aku"]));
console.log(ambilString([1, 2, true, 4, 5, true]));
console.log(ambilString(["semuanya", "adalah", "string"]));

