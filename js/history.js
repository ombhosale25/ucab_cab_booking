let rides=JSON.parse(localStorage.getItem("ucab_rides"))||[]

let container=document.getElementById("rides")

rides.forEach((r,i)=>{

let div=document.createElement("div")

div.className="ride"

div.innerHTML=`
Pickup: ${r.pickup}<br>
Drop: ${r.drop}<br>
Cab: ${r.cab}<br>
Driver: ${r.driver}<br>
Fare: ₹${r.fare}<br>
Status: ${r.status}
<br><br>
<button onclick="cancelRide(${i})">Cancel Ride</button>
`

container.appendChild(div)

})

function cancelRide(index){

let rides=JSON.parse(localStorage.getItem("ucab_rides"))

rides[index].status="Cancelled"

localStorage.setItem("ucab_rides",JSON.stringify(rides))

location.reload()

}