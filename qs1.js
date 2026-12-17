const headphone={
    brand:"sony",
    price:3000,
    color:"red"
}
Object.freeze(headphone);
headphone.mic=true;
console.log(headphone);
