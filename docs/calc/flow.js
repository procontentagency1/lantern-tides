'use strict';
// Rangkaian di lab/flow.html: hasil tiap tahap contoh, berlabuh dan berlayar, empat menit. Untuk docs/BUILD.md, 3b. Jalankan: node docs/calc/flow.js
const F=require('../../lab/flow.js');
for(const sail of [false,true]) for(let n=2;n<=8;n++){const w=F.make();w.load(F.example(n));w.sail=sail;let max=0;for(let i=0;i<60*240;i++){w.step(1/60);w.news=[];max=Math.max(max,w.bits.length)}
console.log(sail,n,JSON.stringify(w.got),'min',w.minute(),JSON.stringify(w.by),'bits',max,'rest',w.bits.filter(b=>b.m=='rest').length, 'float',w.bits.filter(b=>b.m=='float').length)}
