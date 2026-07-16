const menu=document.querySelector(".menu");
const nav=document.querySelector("nav");


menu.onclick=()=>{

if(nav.style.display==="block"){
nav.style.display="none";
}

else{

nav.style.display="block";

}

};



// Booking buttons

const buttons=document.querySelectorAll(".car button");


buttons.forEach(btn=>{

btn.onclick=()=>{

window.location.href=
"https://wa.me/38344558914";

}

});



// simple scroll animation

const items=document.querySelectorAll(
".car,.advantages div,.steps div"
);


window.addEventListener(
"scroll",
()=>{

items.forEach(item=>{

let position=
item.getBoundingClientRect().top;


if(position < window.innerHeight-50){

item.style.opacity="1";
item.style.transform="translateY(0)";

}

});

}

);



items.forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(50px)";
item.style.transition="1s";

});
