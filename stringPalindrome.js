function print(a) {
  console.log(a);
}

function isStringPalindrome(l, r, clean) {
  if (l >=r) return true;

  if (clean[l] !== clean[r]) {
    return false;
  }
  return isStringPalindrome(l + 1, r - 1, clean);
}

const str = "race:'car";
const clean = str.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");
print(clean);
console.log(isStringPalindrome(0, clean.length - 1, clean));
