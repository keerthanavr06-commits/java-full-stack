function greet_afternoon(){
    let text=document.getElementById("greet");
    text.innerText="Good Afternon";
}
function turn_on(){
    let light=document.getElementById("on");
    light.src="/HTML-CSS/files/switch on.jpeg";
}

function turn_off(){
   let light=document.getElementById("of");
   light.src="/HTML-CSS/files/switch off.jpeg";
}

function change_color(){
   let colour=document.getElementById("cap");
   colour.style.backgroundColor="black";
   let txt1=document.getElementById("Data");
   txt1.style.color="yellow";
   let txt2=document.getElementById("greet");
   txt2.style.color="yellow";

}