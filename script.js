// ==============================
// DARK MODE + LOCAL STORAGE
// ==============================

const toggleDark = document.querySelector("#dark-toggle");

if(localStorage.getItem("darkMode") === "on"){
document.body.classList.add("dark");
}

toggleDark.addEventListener("click", function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("darkMode","on");
}else{
localStorage.setItem("darkMode","off");
}

});


// ==============================
// WATER COUNTER
// ==============================

let count = localStorage.getItem("waterCount") 
? parseInt(localStorage.getItem("waterCount")) 
: 0;

let clickCount = 0;

const angkaDisplay = document.querySelector('#angka-counter');
const pesanDisplay = document.querySelector('#counter-pesan');
const waterFill = document.querySelector('#water-fill');

const btnTambah = document.querySelector('#btn-tambah');
const btnKurang = document.querySelector('#btn-kurang');


// ==============================
// UPDATE UI
// ==============================

function updateUI(){

angkaDisplay.textContent = count;

let height = (count/8)*100;
waterFill.style.height = height + "%";

localStorage.setItem("waterCount",count);

// animasi bounce
angkaDisplay.classList.add("bounce");
setTimeout(()=>{
angkaDisplay.classList.remove("bounce");
},300);


// pesan motivasi

if(count === 0){
pesanDisplay.textContent="Yuk mulai minum air!";
}

else if(count < 4){
pesanDisplay.textContent="Masih kurang minum...";
}

else if(count < 8){
pesanDisplay.textContent="Bagus! terus tambah 💧";
}

else{
pesanDisplay.textContent="Hebat! kebutuhan air tercapai 🎉";
}

}


// ==============================
// TOMBOL TAMBAH
// ==============================

btnTambah.addEventListener("click",function(){

if(count < 8){
count++;
updateUI();
}

clickCount++;

if(clickCount === 10){
munculKonfeti();
}

});


// ==============================
// TOMBOL KURANG
// ==============================

btnKurang.addEventListener("click",function(){

if(count > 0){
count--;
updateUI();
}

});


// ==============================
// KONFETI
// ==============================

function munculKonfeti(){

const emoji = ["🎉","✨","🎊","💧"];

for(let i = 0; i < 25; i++){

let confetti = document.createElement("span");

confetti.textContent = emoji[Math.floor(Math.random()*emoji.length)];

confetti.style.position = "fixed";
confetti.style.left = Math.random()*100 + "vw";
confetti.style.top = "-20px";
confetti.style.fontSize = "26px";
confetti.style.zIndex = "999";

document.body.appendChild(confetti);

let jatuh = setInterval(function(){

let top = parseInt(confetti.style.top);
confetti.style.top = top + 5 + "px";

if(top > window.innerHeight){
clearInterval(jatuh);
confetti.remove();
}

},20);

}

}


// ==============================
// LOAD AWAL
// ==============================

updateUI();