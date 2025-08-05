//Step 1 : ดึงข้อมูล User จาก Server ชื่อ Jsonplaceholder ด้วย Built-in fetch Function
async function getUsers() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const users = await response.json();
      
//Step 2 : แปลงข้อมูลที่ได้จาก Server ให้อยู่ในรูปแบบ Array ของชื่อที่มีความยาวตัวอักษรมากกว่า 17 ตัวอักษร
      const longNames = users
        .filter(user => user.name.length > 17)
        .map(user => user.name);
  
        console.log(longNames);

    } catch (error) {
      console.error('Error fetching users:', error);
    }
  }
  
  getUsers();
  
