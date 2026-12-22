// kasar: pemasukan harian target Halcyon, sebagian dipakai untuk benih; beli yang termurah yang terbuka
const inc=d=>{const P=[[1,60],[7,150],[21,600],[42,1400],[63,2600],[84,1500]];for(let i=1;i<P.length;i++)if(d<=P[i][0]){const[a,b]=[P[i-1],P[i]];return a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0])}return 1500};
const L=[];const add=(who,name,cost,day,n,size,after)=>L.push({who,name,cost,day,n,size,after});
// Tobi
add('T','Dapur',60,1,1,'S');add('W','Rumah kaca',0,1,1,'S');add('W','Meja bengkel',0,3,1,'S');add('W','Peti',40,5,0,'S');add('T','Mesin',250,5,1,'S');add('T','Kamar tamu',450,9,1,'S');add('T','Bengkel',300,7,1,'S');add('T','Lambung 1',500,10,2,'B');add('T','Perpustakaan',500,12,1,'S');add('T','Beranda pancing',600,16,1,'S');
add('T','Palka',780,22,2,'S');add('T','Lambung 2',1550,24,2,'B','Lambung 1');
const R=[['Tembaga',1500,20],['Besi',4000,40],['Perak',8000,62]];R.forEach(([m,c,d],i)=>add('T','Refit '+m,c,d,2,'B',i?'Refit '+R[i-1][0]:0));
add('T','Rakit 1',0,28,0,'B');add('T','Kandang ayam',1200,30,2,'S','Rakit 1');add('T','Kandang kambing',2400,38,2,'S','Rakit 1');add('T','Rakit 2',5000,45,2,'B','Rakit 1');add('T','Kelinci',2400,50,2,'S','Rakit 2');add('T','Kandang ayam 2',3000,52,2,'S','Kandang ayam');add('T','Bawah air',3600,56,2,'S','Rakit 2');add('T','Rakit 3',10000,66,2,'B','Rakit 2');
// pandai besi
for(const[a]of[['Penyiram'],['Kait'],['Sabit'],['Kapak batu'],['Senjata']]){const c={'Tembaga':[1200,18],'Besi':[3000,40],'Perak':[6000,62]};let pr=0;for(const m in c){add('B',a+' '+m,process.argv[2]=='murah'?Math.round(c[m][0]*.6):c[m][0],c[m][1],1,'S',pr);pr=a+' '+m}}
// toko
[['Pancing 2',800,8],['Pancing 3',2400,30],['Tas 2',600,6],['Tas 3',2000,25],['Lampu 2',700,20],['Lampu 3',2200,45],['Sonar 1',1500,34],['Sonar 2',3500,58]].forEach(x=>add('K',x[0],x[1],x[2],0,'S'));
for(const [nama,k] of [['lambat',.3],['biasa',.6],['cepat',.8]]){let coin=0,busy={T:0,B:0,K:0,W:0};const done=[],have=new Map();
 for(let d=1;d<=84;d++){coin+=inc(d)*k;let more=true,bought=0;while(more&&bought<2){more=false;const o=L.filter(u=>!have.has(u.name)&&u.day<=d&&coin>=u.cost&&busy[u.who]<=d&&(!u.after||have.get(u.after)<=d));
   // suka selang-seling: dahulukan besar kalau sanggup, kalau tidak termurah
   o.sort((a,b)=>(b.size>a.size?-1:a.size>b.size?1:0)*-1*0||a.cost-b.cost);const u=o[0];if(u){coin-=u.cost;busy[u.who]=d+u.n;have.set(u.name,d+u.n);done.push([d+u.n,u]);more=true;bought++}}}
 done.sort((a,b)=>a[0]-b[0]);const days=[...new Set(done.map(x=>x[0]))];let g=0,at;for(let i=1;i<days.length;i++)if(days[i]-days[i-1]>g){g=days[i]-days[i-1];at=days[i-1]+'-'+days[i]}
 const avg=(days.at(-1)-1)/days.length;const big=done.filter(x=>x[1].size=='B').map(x=>x[0]+':'+x[1].name);
 console.log(nama,'| selesai',done.length,'dari',L.length,'| jeda terlama',g,'hari ('+at+') | rata-rata',avg.toFixed(1),'| terakhir hari',days.at(-1),'| koin',Math.round(coin));console.log('  besar:',big.join(', '));const w=[...Array(12)].map((_,i)=>done.filter(x=>x[0]>i*7&&x[0]<=i*7+7).length);console.log('  per minggu:',w.join(' '))}
