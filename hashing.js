/*NORMAL COUNT WITH OBJECTS
let arr = [1, 2, 2, "a", "a", 1, 4, 5];
let countObj = {};
for (let i = 0; i < arr.length; i++) {
  if (!countObj[arr[i]]) {
    countObj[arr[i]] = 1;
  } else {
    countObj[arr[i]] += 1;
  }
}
console.log(countObj);*/

/* *THIS IS FOR NUMBERS 
let arr=[1,2,2,5,5]
let hashArray=new Array().fill(0)
console.log(hashArray[0])

// hashArray ka indes aisa dikhega [0,1,2,3,4,5]
// ab jaise apne input array me "5" do baar aaya h...then hashArray ke 5th index par 2 store ho jayega...same goes with other elements...


for(let i=0;i<arr.length;i++){
    hashArray[arr[i]] =hashArray[arr[i]]+1;
}
console.log(hashArray)*/

/*NOW FOR CHARACTERS WHAT WE CAN DO IS 
NOTE:This is for lowercase letters only, the string which contains lowercase letters will work here only
let inpStr="abcddbghaarzztanishsharmaisagreatguygreatguygreatguy"
let hashArray=new Array(26).fill(0)
for(let i=0;i<inpStr.length;i++){
    index=inpStr.charCodeAt(i)-97;
    hashArray[index]+=1;
}
function find(char){
    return hashArray[char.charCodeAt(0)-97]
}
console.log(find('h'))*/

/* NOTE: FOR ALL CHARACTES PRESENT
let inpStr="tanishh??61"
let hashArray=new Array(256).fill(0)
for(let i=0;i<inpStr.length;i++){
    index=inpStr.charCodeAt(i);
    hashArray[index]+=1;
}
function find(char){
    return hashArray[char.charCodeAt(0)]
}
// console.log(find('A'))*/

/*HASHMAP IMPLEMENTATION

const arr=[1,4,2,2,3,1,1,4,5,3];
let hashMap=new Map();

for(let i=0;i<arr.length;i++){
    if(hashMap.has(arr[i])){
        hashMap.set(arr[i],hashMap.get(arr[i])+1)
    }
    else{hashMap.set(arr[i],1)}
}
console.log(hashMap);
console.log(hashMap.get(1))*/
