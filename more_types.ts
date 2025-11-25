let arr: string[] = ['hi','me']
let person: {name: string, age: number}
person = {
    name: 'afreedi',
    age: 21
}

enum Directions {North, East, South, West}
const specific_dir = Directions.South
console.log(Directions[specific_dir])

let state : 'ready' | 'loading'
state = 'ready'

// aliasing
type User = {name: string}
const user: User = {name: 'afreedi'}

type Admin = User & {role: string}
const admin: Admin = {name: 'afreedi', role: 'super_user'}

type loading_state = 'success' | 'failed'

// for objects or complex types
interface Person {
    name: string
    age: number
    pointining_dir: Directions,
    loading_state: loading_state
}


const person2: Person = {
    name: 'afr',
    age: 22,
    pointining_dir: Directions.West,
    loading_state: 'success'
}

// iterface are extendable while 'type' not
interface Extendable {
    name: string
}

interface Extendable {
    age: number
}

const extended: Extendable = {name: 'a', age: 1}