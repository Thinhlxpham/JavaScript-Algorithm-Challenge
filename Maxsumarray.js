function maxSubarraySumOneDeletion(arr) {
  if (arr.length === 0) {
    return 0;
  }

  let maxArray = arr[0];
  let maxEndingNoDetection = arr[0];
  let maxEndingDetection = arr[0];

  for (let i = 1; i < arr.length; i++) {
    maxEndingDetection = Math.max(
      maxEndingNoDetection,
      maxEndingDetection + arr[i]
    );

    maxEndingNoDetection = Math.max(arr[i], maxEndingNoDetection + arr[i]);

    maxArray = Math.max(maxArray, maxEndingNoDetection, maxEndingDetection);
  }

  return maxArray;
}

console.log(maxSubarraySumOneDeletion([1, -2, 0, 3]));
