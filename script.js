
const ideas = [

"A detective discovers a hidden city beneath the ocean.",
"A time traveler accidentally changes the future.",
"A robot develops human emotions.",
"A haunted mirror traps the souls of anyone who looks at it.",
"A small town hides a dark supernatural secret.",
"A princess escapes her kingdom to live as a thief.",
"A scientist creates a portal to another universe.",
"A mysterious book predicts the future.",
"A group of strangers wake up on a strange island.",
"A hacker discovers a government conspiracy.",
"A magical forest where time stops.",
"A boy discovers he can talk to animals.",
"A hidden society controlling world events.",
"A cursed object that brings bad luck.",
"A spaceship lost beyond the galaxy."

];

function generateIdea(){

let idea = ideas[Math.floor(Math.random()*ideas.length)];

document.getElementById("ideaBox").innerText = idea;

}

function copyIdea(){

let text = document.getElementById("ideaBox").innerText;

navigator.clipboard.writeText(text);

alert("Copied!");

}

document.getElementById("modeToggle").onclick = function(){

document.body.classList.toggle("dark");

}
