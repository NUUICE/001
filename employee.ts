interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

const employees: Employee[] = [
  { id: 1, name: "Alice", position: "Developer", salary: 30000 },
  { id: 2, name: "Bob", position: "Designer", salary: 28000 },
  { id: 3, name: "Charlie", position: "Manager", salary: 45000 }
];

function findEmployeeByName(employees: Employee[], name: string): Employee | undefined {
  return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

console.log("=== Employee List ===");
employees.forEach(emp => {
  console.log(
    `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`
  );
});

const searchName = "Bob";
console.log(`\n=== Search Result for ${searchName} ===`);
const result = findEmployeeByName(employees, searchName);

if (result) {
  console.log(
    `ID: ${result.id}, Name: ${result.name}, Position: ${result.position}, Salary: ${result.salary}`
  );
} else {
  console.log(`ไม่พบพนักงานชื่อ ${searchName}`);
}
