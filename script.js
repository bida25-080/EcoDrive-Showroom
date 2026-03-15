function darkMode(){
document.body.classList.toggle("dark");
}

function searchCars(){

let input=document.getElementById("search").value.toLowerCase();

let cars=document.getElementById("carList").getElementsByTagName("li");

for(let i=0;i<cars.length;i++){

let text=cars[i].textContent;

cars[i].style.display=text.toLowerCase().includes(input)?"":"none";

}

}

function compareCar(){

let value=document.getElementById("carSlider").value;

let info=document.getElementById("carInfo");

if(value==1){

info.innerHTML="Toyota Prius - 3.6L/100km";

}

else if(value==2){

info.innerHTML="Toyota Aqua - 3.5L/100km";

}

else{

info.innerHTML="Honda Fit Hybrid - 3.9L/100km";

}

}