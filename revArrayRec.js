function print(p) {
  console.log(p);
}


function rev(l,r,arr){
    // if(l>=r){
    //     return;
    // }
    // temp=arr[l]
    // arr[l]=arr[r]
    // arr[r]=temp
    // rev(l+1,r-1,arr)
    while(l<=r){
      temp=arr[l]
      arr[l]=arr[r]
      arr[r]=temp
       l++;
       r--;
    }
   
    return arr
}

const arr=[1,2,4,5,6]

console.log(rev(0, arr.length - 1, arr));