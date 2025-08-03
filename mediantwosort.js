function findMedianSortTwoArray(num1, num2) {
  const mergedArray = num1.concat(num2);
  mergedArray.sort((num1, num2) => num1 - num2);

  const numberLength = mergedArray.length;
  if (numberLength % 2 === 1) {
    return mergedArray[Math.floor(numberLength / 2)];
  } else {
    const middle1 = mergedArray[numberLength / 2 - 1];
    const middle2 = mergedArray[numberLength / 2];
    return (middle1 + middle2) / 2;
  }
}

console.log(findMedianSortTwoArray([1, 3], [2]));
