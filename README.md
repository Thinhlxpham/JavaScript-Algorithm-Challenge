--setup

1. mediantwosort

- The requirement: We want to find median of two sorted array
- Median = The middle value in a sorted list.
  - If the list has odd numbers, median is the middle numbers.
  - If the list has even numbers, median is the average of 2 middle numbers

**Step**

1. Declare function with 2 argument num1, num2 to hold each array of number.
2. Declare varaible merge 2 array which is num1.concat(num2) joins both arrays into one new array.
   - Example: [1, 3].concat([2]) becomes [1, 3, 2]
   - mergedArray now holds the combined values.
3. Using sort method to combine array
4. Find the length of the Array
5. To check if array is odd or even of item
   - If the length is odd
     - return mergedArray[Math.floor(numberLength / 2)];
     - numberLength / 2 finds the middle position.
     - Math.floor() rounds it down to the nearest whole number.
     - Then, we return the value at that middle index.
   - If the length is even
     - If the array has an even number of items, there are two middle numbers.
     - For example, in [1, 2, 3, 4], the middle numbers are 2 and 3.
     - We find both of them, add them, and divide by 2 to get the average.
6. Console.log to run result

---

2. Msxsumarray

- The requiment we want to find maximun array number

**Step**

1. Declare function with arr as argument which can hold array.
2. Set if statement arr number is 0 which will return 0
3. Declare varaible to loop through the array once, and keep track of three things at each step:

- let: Declares a variable whose value can change later.
- arr[0]: The first element in the array. We start our tracking variables here because every subarray must include at least one element.

4. Using for loop over each element
5. Inside for loop update with detection using Math.max with no detection
6. Return maxArray
7. Using console.log to see result
