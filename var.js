const Car={
    brand:" Tata",
    price :150000,
    top_speed: 120,
    color:"red",
    fuel_type: "petrol"

}
delete Car.color
Car["price"]=200000
console.log(Car)