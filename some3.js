function smallestCommons(arr){
  if(arr[0] > arr[1]) arr.reverse();

  let lcmNum = arr[1];   
  let check = 0;

  while(check <= 0){
    check = 0;

    for(let i = arr[0]; i <= arr[1]; i++){
      if(lcmNum % i == 0 && check != -1) continue;  
      else{
        check = -1;
        lcmNum++;
        break;
      }
    }

    if(check == 0 || lcmNum == Infinity) break;
  }

  return lcmNum;
}

console.log(smallestCommons([1, 13]));

//ha ha pizdez
