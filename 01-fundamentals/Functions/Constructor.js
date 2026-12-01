function person(name, age){
    this.name = name;
    this.age = age;
}
const user = new person("Erssie", 22);
console.log(user.name);
console.log(user.age);