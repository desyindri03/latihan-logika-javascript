const random = [null, undefined, 100000, "test ajah", 2000000, false];

// Koding di bawah sini:

let adaBoolean = false;

for (let i = 0; i <= random.length; i++) {
    const elemen = random[i];


if (typeof elemen === "boolean") {
    adaBoolean = true;
    
    break;
}
}

console.log(adaBoolean);
