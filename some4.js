function steamrollArray(array){
  let newArr = [];

  array.forEach((el) => {
    if(el.length > 1){
      for(let i = 0; i < el.length; i++){
        newArr.push(arrayRemover(el[i]));
      }
    }
    else{
      if(el.length !== 0) newArr.push(arrayRemover(el));
    }

    function arrayRemover(data){
      if(Array.isArray(data)) data = data.reduce(() => {});
        while(Array.isArray(data) && data.length > 0){
          data = data.reduce(() => {})
      }
      return data;
    }
  });

  return newArr;

}

console.log(steamrollArray([1, [], [3, [[4]]]]));
