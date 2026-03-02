// using callbacks will present an argument to other functions throughout the code.

let animals = ['Donkey', 'Snail', 'Yak']
// this is the regular function into action.
animals.forEach(function (animal, index){
    console.log(animal, index)
})

// this is the arrow notation version put into action here.
// you can also remove the curly braces too. The same output will occur.
animals.forEach( (animal, index) => {
    console.log(animal, index)
} )

//without the index.
animals.forEach( (animal) =>
    console.log(animal)
 )

// this only works if you have one line of code.
animals.forEach( animal => console.log(animal))