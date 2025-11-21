let arr = [23, 23, 54, 76, 23, 90, 90, 90, 12, 3];
let hashArray = new Map();
for (let item of arr) {
  hashArray.set(item, (hashArray.get(item) || 0) + 1);
}

const freqs = [...hashArray.values()].sort((a, b) => a - b);
console.log(freqs);
const maximum = freqs.at(-1);
const lowest = freqs[0];
const maxobj = {};
const lowobj = {};

for (let [k, v] of hashArray) {
  if (v === maximum) {
    if (Object.keys(maxobj).length !== 0) {
      if (maxobj[v] > k) {
        maxobj[v] = k;
      }
    } else {
      maxobj[v] = k;
    }
  }
  if (v === lowest) {
    if (Object.keys(lowobj).length != 0) {
      if (lowobj[v] > k) {
        lowobj[v] = k;
      }
    } else {
      lowobj[v] = k;
    }
  }
}

console.log("Lowest :", lowobj);
console.log("Max:", maxobj);
