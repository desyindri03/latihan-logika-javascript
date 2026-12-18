function calculateArea (obj) {
   if (!obj) return undefined;


if  (obj.tipe === "persegi" && typeof obj.sisi === "number") {
    return obj.sisi * obj.sisi;
} else if (obj.tipe === "segitiga" && typeof obj.alas === "number" && typeof obj.tinggi === "number") {
    return obj.alas * obj.tinggi / 2;
} else if (obj.tipe === "lingkaran" && typeof obj.jariJari === "number") {
    return Math.PI *obj.jariJari *obj.jariJari;
} else { 
    return undefined;
} 
}


    


