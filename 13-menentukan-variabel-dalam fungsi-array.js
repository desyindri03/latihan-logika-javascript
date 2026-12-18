const hewan = ['semut', 'bison', 'unta', 'sapi', 'bebek', 'bison', 'kucing', 'monyet'];

const stringTumbuhan = 'mawar,padi,ketapang,anggrek,kamboja';


const adaKucing = hewan.includes("kucing");

const indeksSapi = hewan.indexOf("sapi");


const stringHewan = hewan.join(" ");

const arrayTumbuhan = stringTumbuhan.split(",");

const hewanTumbuhan = hewan.concat(arrayTumbuhan);


const tigaHewanPertama = hewan.slice(0, 3);


console.log(adaKucing);
console.log(indeksSapi);
console.log(stringHewan);
console.log(arrayTumbuhan);
console.log(hewanTumbuhan);
console.log(tigaHewanPertama);
