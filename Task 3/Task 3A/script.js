let Name = prompt("Please Enter Your Name", "Name");

let age = prompt("Please Enter your Age", "Age");

let profession = prompt("Please Enter Your Profession", "Profession");

let hobbies = prompt("Please Enter Your Hobbies", "Hobbies");

if (age > 17){

    document.getElementById("Profile").innerHTML = "Hello " + Name +" you are " + age + " years old, You are older than 18. You are a " + profession + ". Your hobbies are " + hobbies + ". Bye have a good day.";

}else {

    document.getElementById("Profile").innerHTML = "Please reload and enter the fields";

}