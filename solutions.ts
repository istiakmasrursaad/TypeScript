// prob01
const filterEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((num) => num % 2 === 0);
};
// console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

// prob02
const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};
// console.log(reverseString("typescript"));

// prob03
type StringOrNumber = string | number;
const checkType = (value: StringOrNumber): string => {
  if (typeof value === "string") {
    return "String";
  } else {
    return "Number";
  }
};
// console.log(checkType("Hello"));
// console.log(checkType(42));

// prob04
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};
const user = { id: 1, name: "John Doe", age: 21 };
// console.log(getProperty(user, "name"));

// prob05
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => ({
  ...book,
  isRead: true,
});

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
// console.log(toggleReadStatus(myBook));

// prob06
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student = new Student("Alice", 20, "A");
//console.log(student.getDetails());


// prob07
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  const intersec = arr1.filter((item) => arr2.includes(item));
  return intersec;
};

//console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
