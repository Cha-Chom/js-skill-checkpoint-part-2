const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

//Step 1 : กรองข้อมูลนักเรียนที่มีคะแนนมากกว่า 50
const studentsAbove50 = students.filter(student => student.score > 50);

//Step 2 : เพิ่มคะแนนนักเรียนแต่ละคนที่ผ่านการกรองในข้อหนึ่ง 10%
const updatedStudentsAbove50 = studentsAbove50.map(student => student.score * 1.1);

//Step 3 : ให้หาผลรวมของคะแนนทั้งหมดจากข้อ 2
const totalScore = updatedStudentsAbove50.reduce((sum, score) => sum + score, 0);

//Step 4 : นำคะแนนที่รวมแล้ว มาแสดงบนหน้าจอ
console.log(`Total score is ${totalScore.toFixed(1)}`);

/*
console.log(studentsAbove50);
console.log(updatedStudentsAbove50);
console.log(totalScore);
*/