// 1-topshiriq
let soat = prompt("Soatni kiriting:");
let daqiqa = Number(soat) * 60;
console.log(soat + " soat " + daqiqa + " daqiqaga teng.");
// 2-topshiriq
let ismi = prompt("Ismingizni kiriting:");
let yoshi = prompt("Yoshingizni kiriting:");
console.log("Ismi: " + ismi + ", Yoshi: " + yoshi);
// 3-topshiriq
let name = "Bekzodbek"; // string
let age = 20;          // number
let student = true;    // boolean

console.log(typeof name);
console.log(typeof age);
console.log(typeof student);
// 4-topshiriq
let son1 = Number(prompt("Birinchi sonni kiriting:"));
let son2 = Number(prompt("Ikkinchi sonni kiriting:"));
let yigindi = son1 + son2;
console.log("Yig'indi: " + yigindi);
// 5-topshiriq
let s1 = Number(prompt("1-sonni kiriting:"));
let s2 = Number(prompt("2-sonni kiriting:"));
let s3 = Number(prompt("3-sonni kiriting:"));
let ortaArifmetik = (s1 + s2 + s3) / 3;
console.log("O'rta arifmetik: " + ortaArifmetik);
// 6-topshiriq
let k1 = Number(prompt("Birinchi sonni kiriting:"));
let k2 = Number(prompt("Ikkinchi sonni kiriting:"));
console.log("Ko'paytma: " + (k1 * k2));
// 7-topshiriq
let b1 = Number(prompt("Bo'linuvchini kiriting:"));
let b2 = Number(prompt("Bo'luvchini kiriting:"));
console.log("Bo'linma: " + (b1 / b2));
// 8-topshiriq
let kv1 = Number(prompt("Birinchi sonni kiriting:"));
let kv2 = Number(prompt("Ikkinchi sonni kiriting:"));
let kvadratlarYigindisi = (kv1 ** 2) + (kv2 ** 2); 
// Yoki: Math.pow(kv1, 2) + Math.pow(kv2, 2)
console.log("Kvadratlari yig'indisi: " + kvadratlarYigindisi);
// 9-topshiriq
let kub1 = Number(prompt("Birinchi sonni kiriting:"));
let kub2 = Number(prompt("Ikkinchi sonni kiriting:"));
let kublarFarqi = (kub1 ** 3) - (kub2 ** 3);
console.log("Kublari farqi: " + kublarFarqi);
// 10-topshiriq
let x1 = Number(prompt("Birinchi sonni kiriting:"));
let x2 = Number(prompt("Ikkinchi sonni kiriting:"));
let kublarKopaytmasi = (x1 ** 3) * (x2 ** 3);
console.log("Kublari ko'paytmasi: " + kublarKopaytmasi);