type Add = (a: number, b: number) => number
const add: Add = (a, b) => a+b

function reverse(x: string): string;
function reverse(x: number[]): number[];

function reverse(x: any) {
  return typeof x === "string" ? x.split("").reverse().join("") : x.reverse();
}

interface LoginReq {
  email: string
  password: string
}

interface LoginResponse {
  token: string
}

function login(cred: LoginReq): Promise<LoginResponse> {
  return new Promise((resolve, reject)=>{
    // code
  })
}

// use zod for runtme validations