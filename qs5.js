const animal={
    name:"Tiger",
    location:"Sundarban"
};
Object.freeze(animal);
animal.location="gazipur"
console.log(animal);

