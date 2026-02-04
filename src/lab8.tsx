type Point = {
  x: number;
  y: number;
};

function printPoint(pt: Point): void {
  console.log(pt.x, pt.y);
}

printPoint({ x: 10, y: 20 });
