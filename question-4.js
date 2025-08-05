const alphaTech = [
    { name: 'Alice', age: 23, department: 'Engineering' },
    { name: 'Bob', age: 19, department: 'Design' }
  ];
  
  const betaSoft = [
    { name: 'Charlie', age: 28, department: 'Engineering' },
    { name: 'David', age: 17, department: 'Support' }
  ];
  
  const gammaDev = [
    { name: 'Eve', age: 25, department: 'Marketing' },
    { name: 'Faythe', age: 18, department: 'Engineering' },
    { name: 'Grace', age: 20, department: 'Engineering' }
  ];
  
//Step 1.1 : Declare function เพื่อเพิ่ม Key: value ของบริษัท

function addCompanyToEmployees(employees, companyName) {
  return employees.map(employee => {
    return {
      ...employee,
      company: companyName
    };
  });
}

//Step 1.2 : เรียกใช้งาน function เพื่อเพิ่มข้อมูล company 
const alphaTechWithCompany = addCompanyToEmployees(alphaTech, 'alphaTech');
const betaSoftWithCompany = addCompanyToEmployees(betaSoft, 'betaSoft');
const gammaDevWithCompany = addCompanyToEmployees(gammaDev, 'gammaDev');

//Step 2 : รวมข้อมูลพนักงานทั้ง 3 บริษัทให้อยู่ใน Array เดียว
// (ปรับเป็นรวมข้อมูลจาก Variable ใหม่ หลังจากเพิ่มข้อมูล company)
const allEmployees = alphaTechWithCompany.concat(betaSoftWithCompany, gammaDevWithCompany);

//กรองเฉพาะพนักงานที่อยู่ในแผนก Engineering และมีอายุตั้งแต่ 20 ปีขึ้นไป (รวมคนที่อายุ 20 ด้วย)
//(แก้ไขการสะกด Engeering, เปลี่ยนเครื่องหมายเป็น >= เนื่องจากรวมคนอายุ 20 ด้วย)
const result = allEmployees
  .filter((employee) => {
    return employee.department === 'Engineering' && employee.age >= 20;})

//แปลงผลลัพธ์ ให้เหลือเพียง  name และ company ของแต่ละคน
  .map((employee) => {
    return {
      name: employee.name,
      company: employee.company
  };
});

console.log(result);
// [
//     { name: 'Alice', company: 'alphaTech' },
//     { name: 'Charlie', company: 'betaSoft' },
//     { name: 'Grace', company: 'gammaDev' }
// ]
  

