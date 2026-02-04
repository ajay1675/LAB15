type Direction = "Up" | "Down" | "Left" | "Right";
type Status = "PENDING" | "SUCCESS" | "FAILED";
function printStatusOrDirection(value: Direction | Status): void {
  console.log(value);
}
printStatusOrDirection("Up");
printStatusOrDirection("SUCCESS");