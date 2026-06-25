/**
 * A function.
 * @param {int} height 
 * @param {int} width 
 * @returns {int} area
 */



function calculateArea(height , width){
    if (height==null) {
        console.log("height is missing");
    }
    else if (width==null) {
        console.log("width is missing");
    }
    else{
        let area = height * width
    return area
}
    //console.log("function calculateArea")
    //alert("function called/excecuted")
}
console.log(calculateArea(5, 10))
console.log(calculateArea(5))
console.log(calculateArea())

//function expression
const add = function(a, b){
    return a + b;
}

//arrow function
const multiply = (a, b) => a * b;
console.log(multiply(5, 10))

const scores = [45, 56, 67, 67, 78];

//access
//78
scores[4]

//67
scores[2]
//45
scores[0]

//56
scores[1]

console.log(scores[1]);
let student_names = ["omondi", "wafula", "kiprotich", "nyambane","topian"];

//print out kiprotich ont he console window 
console.log(student_names[2]);

let governors = [
    ["46","Johnson Sakaja"],
    [1,"Abdulswamad Sheriff"],
    [21,"Irungu Kang'ata"]
];
//The governor of county number 1 is Abdulswamad Sherrif
console.log("The governor of county number ", governors[1][0]," is ", governors[1][1]);

//map (perform an operation on each element)
let doubled = scores.map(x => x * 2);
console.log(doubled);

//properties
//The class has j sudents
console.log("The class has ", student_names.length, " students");

//Kenya has b govenors
console.log("Kenya has ", governors.length, " governors");

//gor
for (let index in scores) {
    console.log(scores[index]);
}

for (let score of scores) {
    console.log(score);
}

//forEach
scores.forEach(function(score){
    console.log("score: ", score);
});

const students = {
        name :"Alice",
        age: 20,
        grade: "A" , 
        "admissionnumber": 183380,
        course: "BBIT",
        group: "2A",
        attendance: 20,
        addAttendance: function(){
            this.attendance += 1;
        }
    };


//accessing properties
console.log('My name is ', students.name," from ", students["admissionnumber"], "university");

//method in the object
students.addAttendance();
console.log(students.attendance);

//array of objects
let student = [
    {adm: 22351, name: "Blessing"},
    {adm: 22352, name: "Ryan"},
    {adm: 22353, name: "Ambrose"},
    {adm: 22354, name: "Neema"}
];

// Option 1: Fix the case
student.forEach(function(student){
    console.log(student.name);  
});

// Option 2: Use clearer naming (recommended)
student.forEach(function(s){
    console.log(s.name);
});

// Option 3: Use arrow function (cleanest)
student.forEach(s => console.log(s.name));

//getting keys of an object

//getting the keys of an object as an array
//console.log(student.keys())
console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));

console.log(document);

const heading = document.querySelector("#mainHeading");
console.log(heading);

const aboutsection = document.querySelector("#about");
console.log(aboutsection);

const allsections = document.querySelectorAll("section");
console.log(allsections);

const allNavlinks = document.querySelectorAll("nav a");
console.log(allNavlinks);

let aboutParagraph = document.querySelector("#about p");

aboutParagraph.textContent = "This text was changed!";
aboutParagraph.style.color = "red";

//setting/setter - updating the page from js
const previewImage = document.querySelector("img");
console.log(previewImage);

//via the DOM
previewImage.setAttribute("title","New Title of Image")
previewImage.setAttribute("alt", "New alternate text for the image")
console.log(previewImage.alt);
console.log(previewImage.title);

//Event Handling - Events (user events - click, key events, scroll)

//get the element of interest - button with an id of changeTextBtn
let changeTextBtn = document.querySelector("#changeTextBtn");
let demoText = document.querySelector("#demoText");

//we are handling the click event for the button with an id of changeTextBtn
changeTextBtn.addEventListener("click", function(event){
    console.log("someone clicked me!");
    demoText.textContent = "I have been changed when you clicked";
    demoText.style.color = "orange";
    demoText.style.fontSize = "16px";
});

//use case 2
let highlightSectionsBtn = document.querySelector("#highlightSectionsBtn");
  highlightSectionsBtn.addEventListener("click", function(event){
    document.querySelector("#about").classList.toggle("section-highlight");
    //highlight all the sections
    //document.querySelectorAll("section").classList.toggle("section-Highlight");

    document.querySelectorAll("section").forEach(function(section){
        section.classList.toggle("section-highlight");
    });

});

//get the textbox with id nameInput
document.querySelector("#nameInput").addEventListener("input", function(event){
    document.querySelector("#nameOutput").textContent  = 
    "Hello " + document.querySelector("#nameInput").value + " !";

});

//case 4 -character counter
let gtaCommentTextArea = document.querySelector("#commentInput");
let charCountParagraph = document.querySelector("#charCount");

gtaCommentTextArea.addEventListener("input",function(e){
//code goes here a.k.a what will be executed when the event happens

//console.log("typing....");

//count the number of characters
let numberOfChars = gtaCommentTextArea.value.length;
console.log("number of character: ",numberOfChars);
//update the paragraph
charCountParagraph.textContent = "characters: "+numberOfChars;

//prevent the user from typing after 60
if (numberOfChars > 60){
    //prevent the default behaviour of the event
    e.preventDefault();
    gtaCommentTextArea.readOnly = true;
}else {
    //update the paragraph
    charCountParagraph.textContent = "Characters: " + numberOfChars;
}

});

//case 5 - keyboard
let KeyOutput = document.querySelector("#keyOutput");

//we,ve attached it to the entire page not just one element
document.addEventListener("keydown", function(event){
    //updating the paragraph
    KeyOutput.textContent = "you pressed: "+event.key;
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

  button.addEventListener("click",event =>{
    li.remove();

  });
  
  
  li.appendChild(button);
  //we append the list to the UL
  wishListItems.appendChild(li);
  //finally we clear the user typed in the input field
  wishListInput.value = "";
  } 

});

//case 6b - removing items from the wishlist
let deleteButtons = document.querySelectorAll("#wishlistItems button");
console.log(deleteButtons);

//iterate a.k.a loop throught the buttons
deleteButtons.forEach(button => {
    button.addEventListener("click" , event => {
        //console.log("delete button clicked");
        //given that the first list is an unordered list
        //given that il has an id of #wishlistItems
        //#wishlistItems li
        //#wishlistItems>li
        //#wishlistItems li:first

        // querySelector - returns the first matching element
        //let first_li = document.querySelector("#wishlistItems");
        //first_li.remove();
        //for one or many
        //<li> <button>Delete</button> </li>

        button.closest("li").remove();
    });
});

let submitButton = document.querySelector("#wishlistForm button");
let feedbackForm = document.querySelector("#feedbackForm"); 
let feedbackOutput = document.querySelector("#feedbackOutput");

feedbackForm.addEventListener("submit", event => {

event.preventDefault();

const name= document.querySelector("#fanName");
const email=document.querySelector("#fanEmail");
const message=document.querySelector("#fanMessage");

feedbackOutput.innerHTML =
"<strong> Fan Feedback </strong><br>" +
"<p>Name: " + name.value + "</p>" +
"<p>Email: " + email.value + "</p>" +
"<p>Message: " + message.value + "</p>";

name.value = "";
email.value = "";
message.value = "";
//add success styles to the output div
feedbackOutput.classList.add('success-text');
});

let restBtn = document.querySelector("#resetBtn");
restBtn.addEventListener("click", event => {
  //undo set text
    demoText.textContent = "Click the button to modify this text using javascript";
    demoText.style.color = "white";
    demoText.style.fontSize = "16px";


    document.querySelectorAll("section").forEach(function(section){
        section.classList.remove("section-highlight");
    });


});