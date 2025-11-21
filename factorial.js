

function fact(n){
    console.time("Timing")
    const arr=[];
    for(let i=1;i<n;i++){
        if(n%i==0){
            arr.push(i)
           
        }
    }
    console.log(arr.sort((a,b)=>a-b))
    console.timeEnd("Timing")
}
fact(94)