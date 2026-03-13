let drivers=[
{name:"Rahul",car:"Swift"},
{name:"Amit",car:"Dzire"},
{name:"Suresh",car:"WagonR"}
]

function bookRide(){

let pickup=document.getElementById("pickup").value
let drop=document.getElementById("drop").value
let distance=document.getElementById("distance").value
let cab=document.getElementById("cabType").value

let rate=10

if(cab==="Sedan") rate=15
if(cab==="SUV") rate=20

let fare=distance*rate

let driver=drivers[Math.floor(Math.random()*drivers.length)]

document.getElementById("fare").innerHTML=
`
Fare: ₹${fare}<br>
Driver: ${driver.name}<br>
Car: ${driver.car}
`

let booking={
pickup,
drop,
distance,
cab,
fare,
driver:driver.name,
status:"Booked"
}

let rides=JSON.parse(localStorage.getItem("ucab_rides"))||[]

rides.push(booking)

localStorage.setItem("ucab_rides",JSON.stringify(rides))

document.getElementById("rideCar").style.left="85%"

alert("Driver is arriving 🚖")

}