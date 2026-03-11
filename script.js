const messages = [
" The cat says: It's okay to cry 🫂",
"You loved someone. That shows your heart is real.",
"You still deserve love, kindness, and happiness.",
"And hey... you're not alone.",
"I'm really glad you're here.",
"One day, you'll look back and see how strong you were.",
"For now, just breathe. The cat believes in you 🐱❤️"
];

let index=0

function cheerUp(){

const message = document.getElementById("message");
const cat = document.getElementById("cat");

message.textContent= messages[index];

index++;

if(index >=messages.length)
index=0;
}

cat.style.transform = "scale(1.1)";
setTimeout(()=>{
    cat.style.transform = "scale(1)";
},200);
