function whatIsInAName(array, object){
  
  let objectKeys = Object.keys(object);
  let arr = Array();

  for(let i = 0; i < array.length; i++){
    let arrObjectKeys = Object.keys(array[i]);

    let result;
    objectKeys.forEach(key => {
      if(!arrObjectKeys.some((el) => el === key)) result = -1;
    })

    if(result == -1) continue;
    else{
      if(objectKeys.every(key => object[key] === array[i][key])){
        arr.push(array[i]);
      };      
    }
  }

  return arr;
}

//

// whatIsInAName([{ "apple": 1 }, { "apple": 1 }, { "apple": 1, "bat": 2 }], { "apple": 1 })

whatIsInAName([{"a": 1, "b": 2, "c": 3}], {"a": 1, "b": 9999, "c": 3})
