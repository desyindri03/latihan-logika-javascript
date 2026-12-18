function tambahSaldo (akunBank, nominal){
    akunBank.saldo += nominal; 
}

function dapatkanSaldo(akunBank) {
    return akunBank.saldo;
}

const akunYudha = {
    pemilik: "Yudha",
    saldo: 10_000_000,
}

tambahSaldo(akunYudha, 1_000_000);
tambahSaldo(akunYudha, 2_000_000);
console.log(dapatkanSaldo(akunYudha));

tambahSaldo(akunYudha, -10_000_000);
console.log(dapatkanSaldo(akunYudha));


