function arrStats(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    const avg = Number((sum / arr.length).toFixed(2));
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    
    return {sum, avg, min, max};
}
console.log(arrStats([1,2,3,4,5,6])); 

