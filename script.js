
const f=new Date('2027-01-06');
setInterval(()=>{
let d=Math.floor((f-new Date())/(1000*60*60*24));
document.getElementById('count').innerText=d+' días para la llegada de los Reyes';
},1000);
