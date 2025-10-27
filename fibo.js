// Fibonacci sequence with an iterative function
function fibo(n) {

    let array = [];

    if (n < 0) {
        return 'Error';
        
    } else if (n == 1) {
        array.push(0);
    } else if (n >= 2) {
        array.push(0,1);
        let counter = n - 2; 
        let index1 = 0;
        let index2 = 1;
        for (let c = counter; c > 0; c--) {
            let result = array[index1] + array[index2];
            array.push(result);

            index1++; index2++;
        }
    }

    return array;
}

// Fibonacci recursively
function fibsRec(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const result = fibsRec(n - 1);
    result.push(result[result.length - 1] + result[result.length - 2]);
    return result;
}


console.log(fibsRec(6));