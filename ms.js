function merge(array1, array2) {

    let i=0;
    let j=0;
    let k=0;

    let mergedArray = [];

    const length1 = array1.length - 1;
    const lenght2 = array2.length - 1;

    while (i <= length1 && j <= lenght2) {
        if (array1[i] < array2[j]) {
            mergedArray[k++] = array1[i++];
        } else {
            mergedArray[k++] = array2[j++];
        }
    }

    for (; i <= length1; i++) mergedArray[k++] = array1[i];
    for (; j <= lenght2; j++) mergedArray[k++] = array2[j];

    return mergedArray;
}

function mergeSort(array) {
    if (array.length > 1) {
       const mid = Math.floor((array.length) / 2);
        const left = mergeSort(array.splice(0, mid));
        const right = mergeSort(array);
        array = merge(left, right);
    }

    return array;
}

console.log(mergeSort([]))
console.log(mergeSort([1]))
console.log(mergeSort([3,1]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));




