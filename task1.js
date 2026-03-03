var name = "Maruthu"
var age = 27
var city = "Bangalore"


console.log(" My Name is "  +  name  + ".");
console.log("I am " + age + "Years Old");
console.log("I am from " + city + ".");

let userName = prompt("Enter Your Name ")
alert("WellCome "+ userName + "!")

let learnJS = confirm("Do You Want to learn JavaScript?")
if(learnJS){
    console.log("Great Chooice");
    
}
else{
    console.log("No problem");
    
}

var name1 = "maruthu"
var num = 123
var bool = true
var undi  ;
var nul = null;

console.log(typeof("maruthu"));
console.log(typeof(123));
console.log(typeof(true));
console.log(typeof(undefined));
console.log(typeof( null));


let colors = ["Red","Blue","Green","Yellow","Black","White"];
console.log("First Color:",colors[0]);
console.log("Last Color:",[colors[colors.length-1]]);
console.log("Total number of colors:",colors.length);

for(let i = 0; i< colors.length;i++){
console.log("color at index", i ,"." , colors[i] );
}

let subjects = ["Math","Science","English","History","Computer"];
let index = Number(prompt("Enter index (0 to 4):"));

if(index >= 0 && index < subjects.length){
    console.log("Select Subject:", subjects[index]);
    
}
else{
    console.log("Invalid ");
    
}

let student ={
    name: "Maruthu",
    age : 27,
    course: "MCA",
    skills: ["HTML","CSS","JavaScript"]
};


console.log("Student name:", student.name);
console.log("Second Skill:", student.skills[1]);
console.log("Course Name:", student.course);

let product = {
    name : "Loptop",
    price : 55000,
    instock : true,
    features: ["8GB Ram ", "512GB SSD", "i5 processor"]

};

console.log("Product Name:", product.name);
console.log("Price:", product.price);
console.log("First Feature:", product.features[0]);
console.log("Stock Available:", product.instock);


if (product.instock === true){

    console.log("Availabel: Yes");
    

}
else{
    console.log("Out of Stock");
    
}


let fruits = {
    tropical :["mango" , "pineapple"],
    berries : ["Strawberry","Blueberry"],
    citrus : ["Orange","lemon"]
};


console.log("Blueberry:", fruits.berries[1]);
console.log("Mango:", fruits.tropical[0]);
console.log("Lemon", fruits.citrus[1]);

let totalCategories = Object.keys(fruits).length;
console.log("Total Categories:", totalCategories);























