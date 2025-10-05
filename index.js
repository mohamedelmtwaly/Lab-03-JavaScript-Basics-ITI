//1-task-1 

//  Write a JavaScript code to remove duplicate items from an array.

// let arr = [1,2,50,3,8,1,6,50];

//1-1-user defined function

// function removeDublicateItems(arr) {
//   let uninqElemnts=[];
//   for (let i = 0; i < arr.length; i++) {
    
//     if (arr.indexOf(arr[i]) === i ) {
//       uninqElemnts.push(arr[i])
//     }
    
//   }
//   console.log(uninqElemnts);
  
// }
// removeDublicateItems(arr)

//1--2-bulit in method 

//use filter

// let uniqNumbers =  arr.filter((ele , index , arr) => arr.indexOf(ele) === index)

// console.log(uniqNumbers);


////////////////////////////////////////////

//2-task2

// Sort them ascending then descending

// let arr = [1,2,50,3,8,1,6,50];

//1-1-user defined function

// //asending sort 

// for (let i = 0; i < arr.length; i++) {
//   for (let j = i+1; j > arr.length; j++) {
//     if (arr[i] < arr[j]) {
//       [arr[i] , arr[j]] = [arr[j] , arr[i]]
//     } 
//   }  
// }

// console.log(arr);

// //decinding
// for (let i = 0; i < arr.length; i++) {
//   for (let j = i+1; j < arr.length; j++) {
//     if (arr[i] < arr[j]) {
//       [arr[i] , arr[j]] = [arr[j] , arr[i]]
//     } 
//   }  
// }

// console.log(arr);

//2-bulit in method 

// //asending sort 

// arr.sort((a,b) => a-b);

// console.log(arr);

// // desing

// arr.sort((a,b) => b-a);

// console.log(arr);

/////////////////////////////////

//3-task-3

// Filter numbers larger than 20

//-1-user defined function

// let arr = [1,2,50,3,8,1,6,50];

// // let filterdArr=[];

// // for (let i = 0; i < arr.length; i++) {
// //   if (arr[i] > 20) {
// //     filterdArr.push(arr[i])

// //   }
  
// // }

// // console.log(filterdArr);

// //2-bulit in method

// let filterdArr =arr.filter(ele => ele > 20);

// console.log(filterdArr);

///////////////////////////////////////////

///4-tas4////

/// Display Max and Min Numbers 

//1-user 

//display max number 

// let arr = [1,2,50,3,8,1,6,50];

// let maxNumber= arr[0];

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > maxNumber ) {
//     maxNumber = arr[i] ;
//   }
  
// }

// console.log(maxNumber);

//display min number 

// let arr = [1,2,50,3,8,1,6,50];

// let minNumbers = arr[0];

// for (let i = 0; i < arr.length; i++) {
// if (arr[i] < minNumbers) {
//   minNumbers = arr[i] ;
// }  
// }
// console.log(minNumbers);

//bulit in method

// let arr = [1,2,50,3,8,1,6,50];


// let maxNumber = Math.max(...arr);

// let minNumber = Math.min(...arr);

// console.log(maxNumber);

// console.log(minNumber);

////////////task-5/////////////

//compute sum of elemnts of array

// let arr = [1,2,50,3,8,1,6,50];

// let sumElemnts = arr.reduce((acc , curr) => acc + curr)

// console.log(sumElemnts);





