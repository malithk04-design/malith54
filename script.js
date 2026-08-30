
function warriorMode(){

alert(
"⚔ WARRIOR MODE ACTIVATED\n\nDiscipline | Courage | Innovation | Excellence"
);

}



// Simple particle movement effect

const particles=document.getElementById("particles");


setInterval(()=>{

particles.style.transform=
`translate(${Math.random()*20}px,
${Math.random()*20}px)`;

},1000);
