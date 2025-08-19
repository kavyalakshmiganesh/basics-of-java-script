console.log("This is console message on JS");
console.error("This is an error");
console.warn("Warning message");
console.info("Information message");
console.debug("Sebugging details....");
//Object-->JSON format
const students=[
    {sname:"Sonu",Grade: "A"},
    {sname:"Harsha",Grade: "B"},
];
console.table(students);
console.group("Groups logs");
console.log("Message-1");
console.log("Message-2");
console.groupEnd();

console.groupcollapsed("collapsed Group");
console.log("Message Inside collapsed group");
console.groupEnd();

let isAdult=false;
console.assert(isAdult, "This person is not an adult!...");