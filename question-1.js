const techupPeople = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 16 },
];

const techcoolPeople = [
  { name: "David", age: 25 },
  { name: "Eve", age: 19 },
];

//Step 1 : รวม Obj ใน Array ทั้งสองเข้าไปใน Array allPeople (ใช้  ES6)
const allPeople = [...techupPeople, ...techcoolPeople];


//Step 2 : กรองพนักงานที่อายุน้อยกว่า 20 (ใช้ Built-in Array Function)
const underTwentyPeople = allPeople.filter(person => person.age < 20);

/*
console.log(allPeople);
console.log(underTwentyPeople);
*/