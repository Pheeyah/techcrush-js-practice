let myProfile = {
    name: "Rofiat",
    age: 24,
    country: "Nigeria",
    hobby: "coding and cooking"
}
const displayProfile = (person) => {
    return `My name is ${person.name}, I am ${person.age} years old from ${person.country} and I love ${person.hobby}.`
}
console.log(displayProfile(myProfile))