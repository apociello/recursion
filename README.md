# Recursion Projects

This repository contains two recursion exercises:

- **Fibonacci:** Iterative (`fibo`) and recursive (`fibsRec`) implementations to generate the first `n` numbers of the sequence.
- **Merge Sort:** Recursive `mergeSort` function that efficiently sorts an array.

The goal is to practice recursion and see how it applies to classic programming problems.

## Files

| File | Description |
|---|---|
| `fibo.js` | Contains `fibo(n)` (iterative) and `fibsRec(n)` (recursive) to generate the first `n` Fibonacci numbers. |
| `ms.js` | Contains `merge(array1, array2)` and `mergeSort(array)`, a recursive implementation of the merge sort algorithm. |

## Usage

Run either file with Node.js:

```bash
node fibo.js
node ms.js
```

### Fibonacci

```javascript
fibo(6);     // [0, 1, 1, 2, 3, 5]
fibsRec(6);  // [0, 1, 1, 2, 3, 5]
```

### Merge Sort

```javascript
mergeSort([3, 2, 1, 13, 8, 5, 0, 1]);  // [0, 1, 1, 2, 3, 5, 8, 13]
```

## Built with
- JavaScript
