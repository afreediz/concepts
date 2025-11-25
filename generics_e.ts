
function sample<T, S>(arg1: T, arg2: S): S {
    return arg2
}

const res = sample<string, number>('hi', 2)

// constraints the class to be of type string or number
class Stack<T extends string | number>{
    private _stack: T[] = []

    constructor(initValues: T[] = []){
        this._stack = initValues
    }

    public pushToStack(value: T) {
        this._stack.push(value)
    }

    /**
     * 
     * @deprecated Use newFn() instead
     */
    public getAllValues(): T[]{
        return this._stack
    }

    /**
     * Get the value from stack
     * @param index - posititon of value
     * @example
     * getValue(0) - returns value of first position
     */
    public getValue(index: number): T

    /**
     * 
     * @param indexes - positions of values
     * @returns - values of positions mentioned
     */
    public getValue(indexes: number[]) : T[]

    public getValue(index: number | number[]): T | T[]{
        if(typeof index == 'number'){
            this._stack[index]
        }else{
            return index.map(i=>this._stack[i])
        }
    }
}

const stack = new Stack<number>()
stack.pushToStack(1)
    
console.log(stack.getAllValues())
console.log(stack.getValue(1))