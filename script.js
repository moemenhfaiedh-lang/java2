function ReverseString(str){
    return str.split("").reverse().join("");

}

function Count(str){
    return str.length;
}

function Capitilize(str){
    str = str.split(" ");
    for(let i =0; i<str.length; i++){
        str[i]=str[i].chartAt(0).toUpperCase()
        }
        str.join(" ");
    return str;
}



function Max(arr){
    let max
    let min
    for(let i = 0;i<arr.length;i++){
        max = arr[0]
        if(arr[i+1]> max ){
            max= arr[i+1]
        }
    }
        for(let i = 0;i<arr.length;i++){
        min = arr[0]
        if(arr[i+1]< min ){
            min= arr[i+1]
        }
    }
    return [max,min];
}


function Some(arr){
    let some = 0
    for(let i = 0;i< arr.length;i++){
        some = some + arr[i]
    }
    return some;
}



function filterArr(arr){
    arr= arr.filter((value) => typeof value === "number");
    return arr;
}


function Factorial(n){
    for (let i = 1; i <= n; i++) {
        n = n * i;
    }
    return n;
}

function Prime(n){
    for(let i = 2;i<n;i++){
        if(n%i === 0){
            return "Note a prime number";
        }else{
            return "prime number";
        }
    }
}


function Fibonacci(n){
    let a = 0 
    let b = 1
    let c = 0
    for (let i = 2; i <=n;i++){
        c = a + b
        a=b
        b=c 
    }
    return c;
}