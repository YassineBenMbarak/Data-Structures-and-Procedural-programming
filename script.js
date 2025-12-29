function sumOfDistinct(arr1, arr2) {
  let distinct = [];

  for (let i = 0; i < arr1.length; i++) {
    if (!arr2.includes(arr1[i])) {
      distinct.push(arr1[i]);
    }
  }

  for (let j = 0; j < arr2.length; j++) {
    if (!arr1.includes(arr2[j])) {
      distinct.push(arr2[j]);
    }
  }

  let sum = 0;
  for (let k = 0; k < distinct.length; k++) {
    sum += distinct[k];
  }

  return sum;
}
let arr1 = [3, 1, 7, 9];
let arr2 = [2, 4, 1, 9, 3];
console.log(sumOfDistinct(arr1, arr2)); 
