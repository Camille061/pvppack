const person =  {
    firstname: "same",
    lastname: "sun",
    fullname() {
        return this.firstname + " " + this.lastname
    }
}

console.log(person.fullname());
 