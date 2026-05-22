let name = prompt("Enter your name:");
let age = prompt("Enter your age:");
let grade = prompt("Enter your grade:");
let fveSub = prompt("Enter your fAV subjects:");
age = Number(age);
grade = Number(grade);
let bonus = grade + 5;
var isPassed = (grade >= 50 && grade <= 100);
console.log(typeof name);
console.log(typeof age);
console.log(typeof grade);
var MyResultHeading = document.getElementById("result");
MyResultHeading.innerHTML = "Name: " + name + "<br>" + "Age: " + age + "<br>" + "Grade: " + grade + "<br>" + 
                            "Five Subjects: " + fveSub + "<br>" + 
                            "Bonus: " + bonus + "<br>" + 
                            "Passed: " + isPassed;