type Add = (a: number, b: number) => number
const add: Add = (a, b) => a+b

function reverse(x: string): string;
function reverse(x: number[]): number[];

function reverse(x: any) {
  return typeof x === "string" ? x.split("").reverse().join("") : x.reverse();
}