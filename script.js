const words=[

"AWS Enthusiast",

"AI Developer",

"Data Science Student",

"Android Developer"

];


let i=0;

let j=0;

let currentWord="";

let isDeleting=false;



function type(){


currentWord=words[i];


if(!isDeleting){

document.querySelector(".typing")

.innerHTML=

currentWord.substring(0,j++);

}

else{

document.querySelector(".typing")

.innerHTML=

currentWord.substring(0,j--);

}



if(j===currentWord.length+1){

isDeleting=true;

}


if(j===0){

isDeleting=false;

i++;

}


if(i===words.length){

i=0;

}


setTimeout(

type,

isDeleting?60:120

);

}


type();