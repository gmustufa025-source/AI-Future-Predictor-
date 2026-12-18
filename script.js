function predict(){
  let name=document.getElementById('name').value.trim();
  let age=parseInt(document.getElementById('age').value) || 20;
  if(!name){alert("Pehle apna naam to likho!");return}
  let jobs=["Software Engineer","Web Developer","Businessman","Doctor","Teacher","AI Expert","Graphic Designer","Bank Officer"];
  let salaries=["Rs. 80,000","Rs. 1,00,000","Rs. 1,20,000","Rs. 1,50,000","Rs. 1,80,000","Rs. 2,00,000"];
  let houses=["Apna Piyara Sa Ghar 🏠","Karachi me Acha Flat","Lahore me Ghar","Islamabad me Ghar","Apne Waliden ke Saath Khubsurat Ghar"];
  let cars=["Honda Civic","Toyota Corolla","Kia Sportage","Suzuki Swift","Honda City"];
  let trips=["Makkah Madina 🕋","Dubai ✈️","Turkey","Northern Areas - Hunza","Murree with Family"];
  let marryLines=[
    "InshaAllah jab career set ho jayega - 25-27 saal me",
    "InshaAllah Waliden ki dua se - 26-28 saal me",
    "InshaAllah achay waqt pe - 24-26 saal me",
    "InshaAllah jab Allah ne likha hoga, achay naseeb se"
  ];
  let r=(arr)=>arr[Math.floor(Math.random()*arr.length)];
  document.getElementById('result').classList.remove('hidden');
  document.getElementById('rName').innerText=name+" ka Future 🔮";
  document.getElementById('rJob').innerText=r(jobs);
  document.getElementById('rSalary').innerText=r(salaries);
  document.getElementById('rHouse').innerText=r(houses);
  document.getElementById('rCar').innerText=r(cars);
  document.getElementById('rMarry').innerText=r(marryLines);
  document.getElementById('rTrip').innerText=r(trips);
  document.getElementById('rLove').innerText=(80+Math.floor(Math.random()*19))+"% ⭐";
  document.getElementById('result').scrollIntoView({behavior:'smooth'});
}
function share(){
  let name=document.getElementById('name').value || "Mera";
  let text="Maine AI Future Predictor try kiya! "+name+" ka future bhot acha hai! Tum bhi try karo!";
  if(navigator.share){navigator.share({text:text})}
  else{alert(text)}
}