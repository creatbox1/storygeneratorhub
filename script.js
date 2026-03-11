
const ideas = [

"A detective discovers a hidden city beneath the ocean",

"A mysterious book that predicts the future",

"A time traveler accidentally changes history",

"A scientist opens a portal to another universe",

"A haunted village where no one ages",

"A hacker discovers a secret government project"

];

function generateIdea(){

let idea = ideas[Math.floor(Math.random()*ideas.length)];

document.getElementById("ideaBox").innerText = idea;

}

function generateConcept(){

let concept = `

In a quiet town surrounded by forests, strange events begin to happen.
People start reporting mysterious lights in the sky and unusual sounds during the night.

A curious young protagonist decides to investigate these strange events.
While exploring an abandoned building on the edge of the town, they discover an old document that reveals a hidden secret.

The document talks about a powerful experiment that was conducted years ago.
As the protagonist digs deeper, they realize the town is hiding something much bigger than anyone imagined.

With the help of a few trusted friends, they begin uncovering clues that lead them to a hidden organization operating in secret.
However, the deeper they go, the more dangerous the mystery becomes.

Now the protagonist must decide whether to reveal the truth to the world or keep the secret hidden to protect everyone they care about.

`;

document.getElementById("ideaBox").innerText = concept;

}
