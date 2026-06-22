/*let*/ age = 20;
var course ="BBIT";
const university="Strathmore ";

//redeclaire
/*let*/ age = 40;

course ="BCOM";

if(true){
 let time="11:30";
 var day ="4th ";
 const year = 2026;


}
//console.log(time);
//console.log(day);
//console.log(year);

/**
 * This function calculates the area of a rectangle
 * @param {int} height
 * @param {int} width
 * @returns {int} area 
 */ 
function calculateArea(height, width){
    if(height==null){
  console.log('height missing!')

    }else if(width==null){
  console.log('width missing!')

    }else{
  let area = height * width;
  return area;

    }
    
   

 //console.log("function calculateArea")
// alert("Function called/executed")
 }

console.log(calculateArea(20,3));
console.log(calculateArea(20));
console.log(calculateArea());

const add =function add(number_1, number_2){
  return number_1 + number_2;

}
console.log(add(4,2));

const multiply = (x,y) => x*y
console.log(multiply(2,5));


/**Javasscript Arrays(related) */

const scores =[45,56,67,67,78];

//access array_name[index]
//78
console.log(scores[4]);
//67
console.log(scores[2]);

//45
console.log(scores[0]);
//56
console.log(scores[1]);
let student_names=["Omondi","Wafula","Kiprotich","Nyambane","toipan"];

//print out kiprotich on the console window
console.log(student_names[2]);

let governors=[
[47,"Johnson Sakaja"],
[1,"Äbdullswamad Sherrif"],
[21,"Irungu Kang'ata"],

];
//THE GOVERNOR FOR COUNTY NUMBER 1 IS ABDULLSWAMAD SHERRIF
console.log("THE GOVERNOR FOR COUNTY NUMBER  " , governors[1][0],"is", governors[1][1]);

//map(perform an operation on each element)
let doubled = scores.map(x=>x*2);
console.log(doubled);

//properties
//the class has j students
console.log("The class has", student_names.length,"students");

//Kenya has b governors
console.log("Kenya has", governors.length,"governors");

//for in
for(let index in scores){
console.log(scores[index]);

}
//for of
for(let score of scores){
console.log(score);
}

//forEach
scores.forEach(function(score){
console.log("score:",score);
}); 

const student={
  name:"Alice",
  age:20,
  passed:true,
  grade:'A',
   "admission number":183380,
   course:"BBIT",
   group:"2A",
   attendance:20,
   addAttendance:function(){
    this.attendance = this.attendance + 1;
   }
};

//accessing items
console.log('My name is'
  , student.name,"from",
  student["admission number"],
  "university"
);

//a method in the object
student.addAttendance();
console.log(student.attendance);

let bbit_2b_student=[
{adm:223251,name:"Blessing"},
{adm:192977,name:"Ryan"},
{adm:222024,name:"Ambrose"},
{adm:220941,name:"Neema"},


];

bbit_2b_student.forEach(function(student){
  console.log( student.name);
});

console.log(Object.keys(student));

console.log(Object.values(student));

console.log(Object.entries(student));

//DOM
console.log(document);
console.log(document );

//Elements on our page
const heading = document.querySelector("#mainHeading");
console.log(heading);

const aboutSection= document.getElementById('about');
console.log(aboutSection);

const allSections = document.querySelectorAll('section');
console.log(allSections);

const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks); 
//get an element
let aboutParagraph = document.querySelector("#about p");

//Cghange its text

aboutParagraph.textContent = "This text was changed!";
aboutParagraph.style.color = "red";

//setting/setter - update
const previewImage = document.querySelector("img");
console.log(previewImage);

//via the DOM
previewImage.setAttribute("title","New Title of Image");
previewImage.setAttribute("alt","New alternate text for the image");
console.log(previewImage.alt);
console.log(previewImage.title);

//Event Handling - Events (user events - click, key events , scroll)

//get the element of interest - button with an id of changeTextBtn
let changeTextBtn = document.querySelector("#changeTextBtn");
let demoText =  document.querySelector("#demoText");


changeTextBtn.addEventListener("click",function(event){
console.log("Someone clicked me!");
demoText.textContent = "I have been changed when you clicked";
demoText.style.color = "orange";
demoText.style.fontSize = "16px";
});

// use case 2
let highlightSectionsBtn = document.querySelector("#highlightSectionsBtn");

highlightSectionsBtn.addEventListener("click", function(event){
  document.querySelector("#about").classList.toggle("section-highlight");
    // REMOVED the single #about toggle line to prevent double-toggling
    
    // Highlight all the sections cleanly
    document.querySelectorAll("section").forEach(function(section){
        section.classList.toggle("section-highlight");
    });
});

document.querySelector("#nameInput").addEventListener("input",function(event){
  
  document.querySelector("#nameOutput").textContent = 
  "Hello " + document.querySelector("#nameInput").value + "!";


});

let gtaCommentTextArea = document.querySelector("#commentInput");
let charCountParagraph = document.querySelector("#charCount");

gtaCommentTextArea.addEventListener("input", function(e){

  //code goes here a.k.a what will be executed when the event happends

  //console.log("typing...");

  let numberOfChars = gtaCommentTextArea.value.length;
 // console.log("Number of characters :", numberOfChars);
  //charCountParagraph.textContent = "Characters: " + numberOfChars;
//prevent the user from typing after 60 characters
if(numberOfChars > 60){
  
  e.preventDefault();
  gtaCommentTextArea.readOnly = true;
}else{
  //update the paragraph
charCountParagraph.textContent = "Characters: " + numberOfChars;

}

});


let keyOutput = document.querySelector("#keyOutput");

document.addEventListener("keydown", function(event){

  keyOutput.textContent = "You pressed : " + event.key ;
});

//case 6 - to - do list
let wishListInput = document.querySelector("#wishlistInput");
let wishListButton = document.querySelector("#wishlistForm button");
//<ul> </ul>
let wishListItems= document.querySelector("#wishlistItems");

wishListButton.addEventListener("click", function(event){

  event.preventDefault();

  let wishListInputValue = wishListInput.value;
  console.log(wishListInputValue);

  if(wishListInputValue != ""){
 //console.log(wishListInputValue);
  let li = document.createElement("li");
  //li.textContent = wishListInputValue;

  let button = document.createElement("button");
  button.textContent = "Delete";
  li.textContent = wishListInputValue ;
  li.appendChild(button);



  wishListItems.appendChild(li);

  wishListInput.value = "";
  } 

});

