interface Animal {
    name: string
    age: number

    speak(word: string): string
}

interface Mammal {
    run(meteres: number): void
}

class Dog implements Animal, Mammal{
    name: string
    age: number

    constructor(name: string, age: number){
        this.name = name
        this.age = age
    }

    speak(word: string): string {
        return `Bow bow ${word}`
    }

    run(meteres: number): void {
        console.log(`running ${meteres}`);
        
    }
}

const dog = new Dog('chromy', 1)
dog.run(20)
console.log(dog.speak('hello world'))