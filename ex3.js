const user={
    name:"siam",
    email:"sdsdsd@gmail.com",
    password:"old"
}
Object.seal(user);
user.password="new";//allowed
user.role="FDE";//not allowed
delete user.email;// not allowed
console.log(user);
