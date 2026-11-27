function diffArray(arr1, arr2){
  let outputArr = Array();
  arr1.concat(arr2).forEach((elem, ...data) => {
    if(data[1].filter(x => x == elem).length == 1) outputArr.push(elem)
  })
  return outputArr;
}

/* this function above, demonstrate some features of JS: 
    chaining methods, 
    high-order function,
    callback, 
    variative template.
*/

console.log(diffArray(["diorite", "andesite", "grass", "dirt", "pink wool", "dead shrub"], ["andesite", "grass", "dirt", "dead shrub"]))
