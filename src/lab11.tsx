// interface Student {
//   name: string;
//   marks: number;
// }

// const students: Student[] = [
//   { name: "Hari", marks: 90 },
//   { name: "Ravi", marks: 85 },
//   { name: "Sita", marks: 88 }
// ];

// students.forEach(s => {
//   console.log(s.name, s.marks);
// });




type PointType = {
    x: number;
    y: number;
};
interface PointInterface {
    x: number;
    y: number;
}
function printPoint(point: PointType | PointInterface): void {
    console.log(`x = ${point.x}, y = ${point.y}`);
}

const pointA: PointType = { x: 10, y: 20 };
const pointB: PointInterface = { x: 5, y: 15 };
printPoint(pointA); 
printPoint(pointB); 