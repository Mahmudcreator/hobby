// MATRIX EFFECT
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"アァカサタナハマヤャラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const chars = letters.split("");

const fontSize = 16;
const columns = canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){
    drops[i] = 1;
}

function drawMatrix(){
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){

        const text =
            chars[Math.floor(Math.random()*chars.length)];

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if(
            drops[i] * fontSize > canvas.height &&
            Math.random() > 0.975
        ){
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix,33);

// AUTO TYPING
const codeText = `const developer = {
    name: "Mahmud",
    skill: "Web Development",
    html: true,
    css: true,
    javascript: true,
    react: true,
    git: true,
    bootstrap: true,
    tailwindcss: true
};

function buildFuture(){
    return "Creating Amazing Websites 🚀";
}

console.log(buildFuture());`;

const codeElement =
document.getElementById("code");

let index = 0;

function typeCode(){

    if(index < codeText.length){

        codeElement.innerHTML =
            codeText.substring(0,index+1) +
            '<span class="cursor">|</span>';

        index++;

        setTimeout(typeCode,40);

    }else{

        codeElement.innerHTML += `
<div class="success">
✅ WEBSITE CREATED SUCCESSFULLY
</div>`;
    }
}

typeCode();

// RESIZE
window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});