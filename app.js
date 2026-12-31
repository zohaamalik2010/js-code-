alert("I'am Zohamalik and I'am fonted developer");
var a = 456;
var b = 79-1;
var c = '50'-5;
var d = '34';
console.log("a=" , a, "b=", b, "c=" , c, "d=" ,d);
var firstname = 'zoha';
var lastname = 'khalil';
console.log(firstname,lastname);
var text = "THIS IS OUR MY 3rd JS CLASS AND WE'RE PRATICING JS KEY TOPICS";
alert(text);
console.log(text);
document.write("<font color='aqua' size='20' face='Arial'><b><center>"  ,text , "</center><b/></font>");
var name= prompt("Enter your name");
document.write("MY NAME IS " ,name);
var num1 = prompt('Enter value of Num 1');
var num2 = prompt('Emter value of Num 2');
var sum = num1 + num2;
console.log(num1 , num2);
var product =  prompt("Enter your fovt product");
var product = 'lipGloss';
console.log(product);
let num1 = 8;
let num2 = 6;
num1 = '2';
console.log((num1/num2).toFixed(3));
let a = 4;
let b = 2;
console.log(a+b);
console.log(a-b);
console.log(a/b);
console.log(a*b);
console.log(a%b);
console.log(++a, ++b);
console.log(--a, b--);
console.log(a**b);
let a = 2;
let b = 4;
console.log(a++);
console.log(a++);

if statment

let age = prompt("Enter Your Correct Age");
if ( age>=18){
    alert("Congratulation 💖 , you're Eligible for voting 💳");
}
else{
    alert("Sorry! grow up a bit more, your're not eligible for this 😭")
}
let cake = prompt("Enter Your Correct cake");
if (cake=== cake){
    alert("YES  cake is avaible 🎂");
}

let num = prompt('Enter Your Number:');
if(num % 2 === 0){
    alert("Its an Even Number 🟢");
}
else if (! num % 2 == 0){
    alert("Its an odd Number 🔴");
}

let name = prompt("ENTER YOUR NAME :");
let  fname = prompt("ENTER YOUR  FATHER NAME:");
let age = prompt("ENTER YOUR AGE:");
let id = prompt("ENTER YOUR ID NO:");
let course = prompt("ENTER YOUR COURSE:");
let img = prompt('Enter the correct image URL:');

document.write("<center><font size = '20' color = 'red' face = 'Arial'> PROMPT USER DATA :-</font><br><br>"); 
document.write("<b> Name : </b>" , name , "<br><br>");
document.write("<b>FATHER NAME: </b>" , fname , "<br><br>");
document.write("<b> AGE: </b>" , age , "<br><br>");
document.write("<b> ID NO : </b>" , id , "<br><br>");
document.write("<b> COURSE: </b>" , course , "<br><br>");
document.write("<b>Profile: </b> <br>" , `<img src='${img}' height='100' width='100'/>` , "<br><br>");

swal("This is my sweet alert !");
swal("Attention Here 🟢" , "our sales are live Now , Up to 50% off");
swal("Are You Sure ? " , "You wanted to delete Your all file ?" , "warning");
success , warning , error , info
swal("" , "This is a text" , "success");
swal({
    title: "Welcome to the digital world",
   text: "nove app",
    icon: "success",
})
swal({
    title: "Are You Sure ?",
    text: "You want to buy this all",
    icon: "info",
    buttons: ["Sure","cancel"],
   dangerMode: "ture",
})
swal({
    title: "Are You Sure ?",
    text: "Once deleted, you will not be able to recover this imaginary file!",
    icon: "warning",
    buttons: ture,
    dangerMode: ture,
})
.then((code)=>{
if(code){
    swal({
        text: "Poof! Your imaginary file has been deleted!",
        icon: "success"
    });
}else{
    swal("Your imaginary file is safe!");
}
})
swal({
    title: "What is your name ?",
    content: "input"
})
.then((value)=>{
swal('Your Name is :', value)
});
Swal.fire({
    title: "The Internet? ",
    text: "That thing is still around ?",
    icon: "question"
});
swal.fire({
    title: "oppss.....",
    text: "Something went wrong !",
    icon: "error",
    footer: "<a href='#'> Why do I have this issue?</a>"
});
swal.fire({
    imageUrl: "https://shorturl.at/W1O2V",
    imageHeight: "400",
    imageWidth: '400',
    imageAlt: "Dev Theme"
});
swal.fire({
    title: "Welcome to my websibe",
    text: "restaurant websibe",
    imageUrl: "https://www.nicepng.com/png/detail/9-96062_pink-emoji-heart-png.png",
    imageHeight: "100",
    imageWidth: "100",
    confirmButtonColor: "rgb(144, 32, 148)",
    background: "rgb(238, 179, 179)",
    confirmButtonText: "sure",
    color: "purple"
})
swal.fire({
    title: "Custom width, padding, color, background.",
    background: "url('https://png.pngtree.com/thumb_back/fh260/background/20231004/pngtree-3d-rendered-brown-wooden-bark-wallpaper-with-wood-texture-background-image_13588304.png')",
    color: "rgb(6, 161, 192)",
    confirmButtonText: "Done",
    confirmButtonColor: "rgb(20, 200, 220)",
    width: "500",
    height: "500",
    backdrop: `
    rgba(23, 67, 89, 0.4)
    url("https://img.magnific.com/free-vector/cute-cloud-winter-wearing-hat-cartoon-vector-icon-illustration-nature-holiday-icon-isolated-flat_138676-13304.jpg?semt=ais_hybrid&w=740&q=80")
    no-repeat
    left top
    -100px`,
    draggable: ture
})
let studsName = ['Erum' , 'Hafsa' , 'Tahira' , 'fatima' , 'uroosa' , 'ayesha' , 'maryam' , 'eshal' , 'aiza' , 'maheen' , 'rameen'];
console.log(studsName.length);

console.log('My Fav Stud Name is:',studsName[8]);

with () => method
without () = properties

let arr = ['Rameen' , 23 , 346298 , true , 'rameen67@gmail.com' , null , undefined , ['painting' , 'reading' , 'coding'] , { address:{
    city: 'karachi' , 
    area: 'Baloch colony'
} } ];

typeof method is used to check the datatype of the value.

console.log(typeof arr[0]);
console.log(typeof arr[1]);
console.log(typeof arr[2]);
console.log(typeof arr[3]);
console.log(typeof arr[4]);
console.log(typeof arr[5]);
console.log(typeof arr[6]);
console.log(typeof arr[7]);
console.log(typeof arr[8]);

let fvrFood = ['Soup' , 'Fish n Chips' , 'Beef Smash Burger' , 'Corn Dog' , 'Chicken Mandi' , 'Prawn Tampora' , 'Haleem' , 'dumplings' , 'lasagna' , 'pizza' , 'khawsa'];

delete fvrFood[4];
delete fvrFood[6];
delete fvrFood[9];
console.log(fvrFood);

fvrFood[11] = 'Chicken Biryani'

fvrFood[3] = 'Chawmein';
console.log(fvrFood);



methods => with () and after the variable => data.push() , data.pop()
methods => without () but before the variable => delete data , typeof data
property = without () but after the variable witha . => data.length


.push() , .pop() , shift() , unshift() , .slice() , .splice()

let fvrFood = ['Soup' , 'Fish n Chips' , 'Beef Smash Burger' , 'Corn Dog' , 'Chicken Mandi' , 'Prawn Tampora' , 'Haleem' , 'dumplings' , 'lasagna' , 'pizza' , 'khawsa'];

fvrFood.shift();
fvrFood.shift();

fvrFood.unshift('fried Rice' , 'taragon Steak');
console.log(fvrFood);


fvrFood.pop();
fvrFood.pop();
fvrFood.pop();
fvrFood.pop();

fvrFood.push('Chicken Biryani' , 'Alfredo Pasta' , 'Chicken chesse Burger');
splice
let days = ["monday" ,"tuesday", "wednesday" , "birthday" , "thuresday" , "friday" ,"saturday" ,"sunday" ];
days.splice(3,1);
console.log(days);
let colors = ["pink" ,"blue" ,"red" ,"purple" ,"orange"]
colors.splice(2,0, "white" ,"black");
console.log(colors);

splice add delrte
let letter =['H' ,'J' ,'7' ,'9' ,'F' ,'S' ,'E' ,'M' ,'T'];
letter.splice(2,2);
letter.splice(5,0,'A' ,'U' ,'K');
console.log(letter);

for loop  => for loop , for in loop , for each loop, 
while loop , do while loop

let text = 'javascript 2k26';
for(let i=1; i<=20; i++){
    console.log(i,')' + text);
    
}
let text = 'zoha khalil';
for(let i=20; i>=1; i--){
    console.log(i+')' + text);
    
}
for(let i = 1; i<=20; i++){
    if(i%2==0){
        console.log(i+')Even');
        
    }
    else{
        console.log(i+') Odd');
        
    }
}
let names = ['zoha','khalil','abya','zunaira','nosheen','areeba','ahmed'];
let idno = [6542,5542,5747,8849,8365,4672,8692,76882,6645];

for(let i = 0;i<names.lenght;i++){
    console.log("<b>Student Name: </b>" , names[i],"<br>","<b>idno: </b>" , idno[i],"<br>");

}
let num = +prompt('Enter Any Number You Want:❤🧡');
let range = +prompt("Enter Any range of the table:");
for(let i=1; i<=range; i++){
    document.write(num , " x " , i , ' = ' , num*i , "<br>")
}


let a = 2;
let b = 4;
console.log(a++);
console.log(a++);


for loop  => for loop , for in loop , for each loop, 
while loop , do while loop

let text = 'javascript 2k26';
for(let i=1; i<=20; i++){
    console.log(i,')' + text);
    
}
let text = 'zoha khalil';
for(let i=20; i>=1; i--){
    console.log(i+')' + text);
    
}
for(let i = 1; i<=20; i++){
    if(i%2==0){
        console.log(i+')Even');
        
    }
    else{
        console.log(i+') Odd');
        
    }
}
let names = ['zoha','khalil','abya','zunaira','nosheen','areeba','ahmed'];
let idno = [6542,5542,5747,8849,8365,4672,8692,76882,6645];

for(let i = 0;i<names.lenght;i++){
    console.log("<b>Student Name: </b>" , names[i],"<br>","<b>idno: </b>" , idno[i],"<br>");

}
let num = +prompt('Enter Any Number You Want:❤🧡');
let range = +prompt("Enter Any range of the table:");
for(let i=1; i<=range; i++){
    document.write(num , " x " , i , ' = ' , num*i , "<br>")
}
let check = prompt('Enter You City Name:').toLowerCase();
let cleanestCity = ['islamabad','lahore','quetta','murree','peshawer','kashmir','hydrabad'];
let matchFound =  false;
for(let i=0; i<cleanestCity.length; i++){
    if(check === cleanestCity [i]){
        matchFound = true;
        document.writeln('You City is One of the cleanest city🧡💞');
        break;
    }
}
if(!matchFound){
    document.writeln('Sorroy, Its Not In The List');
}


let name = ['zunaira','abya','nosheen','zoha','fatima','areeba','yusra'];
let ranks = ['1<sup>st</sup>' ,'2<sup>nd</sup>','3<sup>rd</sup>'];

let Studentranks = false;
let checkid = +prompt('Enter You  correct name:');
for(let i=0; i< name.lenght; i++){
    if( checkid === name[i]){
        Studentranks = true;
        if(i<3){
            document.write('Congratulation You Got' , ranks[i] ,"position")
        }
        else{
            document.writeln('Congrants you pass!');
        }
        break;
    }
}
if(!Studentranks){
    document.writeln("Better Luck Next Time!");
}

let range = (Math.random()*10)+1
console.log(range);



charAt()

let text = "javascript is a very fast programming language";
console.log(text.charAt(5));

indexOf()

let para =`A paragraph is a self-contained jav section of writing—usually one or more sentences—that focuses on a single main idea or point, marked visually by Jav  indentation or a blank line. As a verb, it means to write in jaV paragraphs or divide text into  jav them.`;

console.log(para. lastIndexOf('or'));

let colors = ['red' , 'skyblue' , 'purple' , 'pink' , 'hotPink' , 'yellow' , 'orange' , 'gray' , 'green' , 'lightGreen' , 'beige' , 'brown' , 'maroon' , 'peach' , 'teal', 'coral' , 'blue' , 'voilet' , 'cyan' , 'olive' , 'rgb(244, 175, 255)'];

let heading = document.getElementById('heading');
let para = document.getElementById('para');

function changeColor(){
    let random = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[random];
}

function changeText(){
     let random = Math.floor(Math.random() * colors.length);
     heading.style.color= colors[random];
     para.style.color= colors[random];
}

