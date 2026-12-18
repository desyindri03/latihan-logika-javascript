const buah = "Jeruk";

switch (buah) {
  case "Jambu":
    console.log("Jambu harganya 20.000/kg");
    break;
  case "Jeruk":
    console.log("Jeruk harganya 15.000/kg");
    break;
  case "Pisang":
    console.log("Pisang harganya 17.000/kg");
    break;
  default:
    console.log(`Maaf, kami tidak menyediakan buah ${buah}`);
}
