function tambah (a, b) {
    return a += b;
}

console.log(tambah(10, 15));

function kurang (a, b) {
    return a -= b;
}

console.log(kurang (95, 25));

function kali (a, b) {
    return a * b;
}

console.log(kali (100, 3));

function bagi (a, b) {
    if (b === 0) {
        return undefined;
    } else {
        return a / b;
    }
}

console.log(bagi (10, 4));
console.log(bagi (10, 0));
