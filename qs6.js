const food={
    name:"pizza",
    price:500,
    size:"large"
}
Object.seal(food);
food.price=400,
console.log(food);
