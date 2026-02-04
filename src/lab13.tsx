class Student {
  public name: string;
  private rollNo: number;

  constructor(name: string, rollNo: number) {
    this.name = name;
    this.rollNo = rollNo;
  }

  showRollNo(): void {
    console.log(this.rollNo);
  }
}

const st = new Student("Ajay", 101);
console.log(st.name);
st.showRollNo();