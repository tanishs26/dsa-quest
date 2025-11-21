function print(a){
    console.log(a)
}

function fib(n){
   a=0;b=1;
   print(0)
   print(1)
   for(i=2;i<n;i++){
    c=a+b;
    console.log(c);
    a=b;
    b=c;
   }
}

fib(10)