// //================1
// const students1 = [
//     { name: "Quincy", percent: 96 },
//     { name: "Jason", percent: 84 },
//     { name: "Alexis", percent: 100 },
//     { name: "Sam", percent: 65 },
//     { name: "Katie", percent: 90 },
//     { name: "Anna", percent: 75 },
//   ];
  
//   function getNamesByGrade(students, grade) {
//     const withGrades = students.map(s => {
//       let g;
//       if (s.percent >= 85) g = 5;
//       else if (s.percent >= 70) g = 4;
//       else if (s.percent >= 60) g = 3;
//       else g = 2;
  
//       return { ...s, grade: g };
//     });
  
//     return withGrades.filter(s => s.grade === grade).map(s => s.name);
//   }
  
//   console.log(getNamesByGrade(students1, 5));
  
//   //================2
//   const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit'];
  
//   const countAnimals = animals.reduce((acc, el) => {
//     acc[el] = (acc[el] || 0) + 1;
//     return acc;
//   }, {});
  
//   console.log(countAnimals);
  
//   //================3
//   const arr3 = [1, 2, 3, 4, 5];
//   const square = arr3.map(n => n ** 2);
  
//   console.log(square);
  
//   //================4
//   const arr4 = [1, -4, 12, 0, -3, 29, -150];
  
//   const sumPositive = arr4
//     .filter(n => n > 0)
//     .reduce((a, b) => a + b, 0);
  
//   console.log(sumPositive);
  
//   //================5
//   const str5 = 'George Raymond Richard Martin';
  
//   const initials = str5
//     .split(' ')
//     .map(w => w[0])
//     .join('');
  
//   console.log(initials);
  
//   //================6
//   const arr6 = [
//     { name: 'John', age: 13 },
//     { name: 'Mark', age: 56 },
//     { name: 'Rachel', age: 45 },
//     { name: 'Nate', age: 67 },
//     { name: 'Jeniffer', age: 65 }
//   ];
  
//   arr6.sort((a, b) => a.age - b.age);
  
//   const ageDiff = arr6[arr6.length - 1].age - arr6[0].age;
  
//   console.log(ageDiff);
  
//   //================7
//   const arr7 = [1, 2, 3, 4, 5, 6, 7, 8];
  
//   function splitEvenOdd(arr) {
//     return {
//       even: arr.filter(n => n % 2 === 0),
//       odd: arr.filter(n => n % 2 !== 0)
//     };
//   }
  
//   console.log(splitEvenOdd(arr7));
  
//   //================8
//   const arr8 = [1, 2, 2, 3, 4, 4, 5];
  
//   function removeDuplicates(arr) {
//     return arr.reduce((acc, el) => {
//       if (!acc.includes(el)) acc.push(el);
//       return acc;
//     }, []);
//   }
  
//   console.log(removeDuplicates(arr8));
  
//   //================9
//   const products = [
//     { id: 6, name: "Phone", price: 12000, rating: 4.5 },
//     { id: 2, name: "Acer", price: 10000, rating: 4.3 },
//     { id: 1, name: "Mac", price: 17000, rating: 4.7 },
//     { id: 4, name: "HP", price: 21000, rating: 4.1 },
//     { id: 5, name: "Dell", price: 35000, rating: 4.9 },
//   ];
  
//   products.sort((a, b) => a.id - b.id);
//   console.log(products);
  
//   //================10
//   const bestRating = [...products].sort((a, b) => b.rating - a.rating)[0];
//   console.log(bestRating);
  
//   //================11
//   const cheapest = [...products].sort((a, b) => a.price - b.price)[0];
//   console.log(cheapest);
  
//   //================12
//   const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
//   console.log(totalPrice);
  
//   //================13
//   const productNames = products.map(p => p.name);
//   console.log(productNames);
  
//   //================14
//   const findProduct = products.find(p => p.id === 5)?.name;
//   console.log(findProduct);
  
//   //================15
//   const withoutId4 = products.filter(p => p.id !== 4);
//   console.log(withoutId4);
  
//   //================16
//   const str16 = "AbdulazizProgrammer";
  
//   function isOnlyLetters(str) {
//     return str.split('').every(c => c.toLowerCase() !== c.toUpperCase());
//   }
  
//   console.log(isOnlyLetters(str16));
  
//   //================17
//   const arr17 = [false, 1, 10, "", null, "abdulaziz", 1.13, 0];
  
//   function getTruthyFalsy(arr) {
//     return {
//       truthy: arr.filter(Boolean),
//       falsy: arr.filter(v => !v)
//     };
//   }
  
//   console.log(getTruthyFalsy(arr17));
  
//   //================18
//   const str18 = "Men Abdulaziz Programmerman";
  
//   const lengths = str18.split(' ').map(w => w.length);
  
//   console.log(lengths);
  
//   //================19
//   const str19 = "Men Abdulaziz Programmerman";
  
//   const hasSpace = str19.split('').some(c => c === ' ');
  
//   console.log(hasSpace);
  
//   //================20
//   const obj20 = { a: 2, b: 5, c: 7 };
  
//   const objRes = Object.entries(obj20).map(([k, v]) => k + v);
  
//   console.log(objRes);
  
//   //================21
//   function digitSum(n) {
//     if (n === 0) return 0;
//     return (n % 10) + digitSum(Math.floor(n / 10));
//   }
  
//   console.log(digitSum(1234));
  
//   //================22
//   const pupils = [
//     { name: "Elbek", protcent: 95 },
//     { name: "Zafar", protcent: 78 },
//     { name: "Aziz", protcent: 83 },
//     { name: "Jasur", protcent: 88 },
//     { name: "Bobur", protcent: 66 },
//     { name: "Kamron", protcent: 75 },
//   ];
  
//   const avg = pupils.reduce((s, p) => s + p.protcent, 0) / pupils.length;
  
//   console.log(avg);
  
//   //================23
//   const pupilsGrade = pupils.map(p => {
//     let grade;
//     if (p.protcent >= 90) grade = 5;
//     else if (p.protcent >= 80) grade = 4;
//     else if (p.protcent >= 70) grade = 3;
//     else grade = 2;
  
//     return { ...p, grade };
//   });
  
//   console.log(pupilsGrade);
  
//   //================24
//   const isPassed = pupils.map(p => ({
//     ...p,
//     isPassed: p.protcent >= 70
//   }));
  
//   console.log(isPassed);
  
//   //================25
//   const result25 = pupils.reduce((acc, p) => {
//     if (p.protcent >= 70) acc.passed++;
//     else acc.failed++;
//     return acc;
//   }, { passed: 0, failed: 0 });
  
//   console.log(result25);