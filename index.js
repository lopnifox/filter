
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const result = numbers.filter(number => number % 2 === 0);
console.log(result);

const words = ['alma', 'körte', 'barack', 'szilva', 'banán'];
const longWords = words.filter(word => word.length > 5);
console.log(longWords);

const aletters = words.filter(word => word.includes('a'));
console.log(aletters);

const employees = [
    {id: 1, name: "Erős István", city: "Budapest", salary: 395 },
    {id: 2, name: "Nagy János", city: "Debrecen", salary: 450 },
    {id: 3, name: "Kovács Péter", city: "Szeged", salary: 410 },
    {id: 4, name: "Tóth Gábor", city: "Miskolc", salary: 380 },
    {id: 5, name: "Szabó László", city: "Pécs", salary: 420 }
];

const szegedEmps = employees.filter(employee => employee.city === "Szeged");
console.log(szegedEmps);

const products = [
    {id: 1, name: "Laptop", price: 1500, stock: 25},
    {id: 2, name: "Telefon", price: 800, stock: 50},
    {id: 3, name: "Egér", price: 100, stock: 100},
    {id: 4, name: "Kamera", price: 200, stock: 75},
    {id: 5, name: "Billentyűzet", price: 300, stock: 60}
]

const expensiveProducts = products.filter(product => product.price >= 10 && product.stock >= 25);
console.log(expensiveProducts);

const names = ['Anna', 'Béla', 'Cecília', 'Dávid', 'Eszter', 'Dávid', 'Eszter'];
const uniqNames = names.filter((name, index, array) => array.indexOf(name) === index);
console.log(uniqNames);

const students = [
    { name: "Kiss Péter", grade: 5},
    { name: "Nagy Anna", grade: 2},
    { name: "Kovács Gábor", grade: 3},
    { name: "Tóth Eszter", grade: 4},
    { name: "Szabó László", grade: 5}
];

const fifthsStudents = students.filter(student => student.grade === 5).map(student => student.name);