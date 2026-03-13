const drivers = [
{name:"Rahul",car:"Swift",rating:4.5},
{name:"Amit",car:"Dzire",rating:4.7},
{name:"Suresh",car:"WagonR",rating:4.3},
{name:"Ravi",car:"Innova",rating:4.8}
]

function assignDriver(){

let random = Math.floor(Math.random()*drivers.length)

return drivers[random]

}