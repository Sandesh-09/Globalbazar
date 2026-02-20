let mainPage = document.querySelector(".mainPage");
let blogContent = document.querySelector(".blogContent");
let cardMen = document.querySelector(".cardMen");
let cardgirl = document.querySelector(".cardgirl");
let aboutPage = document.querySelector(".about");
let contactus = document.querySelector(".contact");

// this is my editing//

let authmodal = document.querySelector(".auth-modal");

// THIS IS CHATGPT EDIT 
function setActiveLink(linkId) {
   const links = document.querySelectorAll('nav a');
   links.forEach(link => link.classList.remove('active'));
   document.getElementById(linkId).classList.add('active');
}
// END 


function home() {
   mainPage.style.display = "flex";
   cardMen.style.display = "block";
   cardgirl.style.display = "block";
   blogContent.style.display = "block";
   contactus.style.display="block";

   // this is my coding editing //

   authmodal.style.display="none";
   

//   
   document.getElementById("blog").style.color = "black";
   document.getElementById("shop").style.color = "black";
   document.getElementById("home").style.color = "rgb(1, 190, 190)";
   document.getElementById("about").style.color = "black";
   document.getElementById("contact").style.color="black";
   // helo ya//
   // document.getElementById("log in").style.color ="black";
   // document.getElementById("sign up").style.color ="black";
// hello ya end//




}


function shop() {
   cardMen.style.display = "block";
   cardgirl.style.display = "block";
   mainPage.style.display = "none"
   blogContent.style.display = "none";
   aboutPage.style.display = "none";
   contactus.style.display="none";
  
   // this is my editing //
   authmodel.style.display="none";
   
   document.getElementById("blog").style.color = "black";
   document.getElementById("about").style.color = "black";
   document.getElementById("shop").style.color = "rgb(1, 190, 190)"
   document.getElementById("home").style.color = "black"
   document.getElementById("contact").style.color="black";

 // this is my editing //
   // document.getElementById("log in").style.color ="black";
   // document.getElementById("sign up").style.color ="black";
}


function blog() {

   cardMen.style.display = "none";
   cardgirl.style.display = "none";
   mainPage.style.display = "none";
   blogContent.style.display = "block"
   aboutPage.style.display = "none";
   contactus.style.display="none";
   authmodel.style.display="none";

   document.getElementById("blog").style.color = "rgb(1, 190, 190)";
   document.getElementById("home").style.color = "black"
   document.getElementById("shop").style.color = "black"
   document.getElementById("about").style.color = "black";
   document.getElementById("contact").style.color="black";

// editing//
   // document.getElementById("log in").style.color ="black";
   // document.getElementById("sign up").style.color ="black";


}


function about() {
   aboutPage.style.display = "block";
   cardMen.style.display = "none";
   cardgirl.style.display = "none";
   mainPage.style.display = "none";
   blogContent.style.display = "none";
   contactus.style.display="none";

   authmodel.style.display="none";

   document.getElementById("blog").style.color = "black";
   document.getElementById("home").style.color = "black"
   document.getElementById("shop").style.color = "black";
   document.getElementById("about").style.color = "rgb(1, 190, 190)";
   document.getElementById("contact").style.color="black";
   // editing//
   // document.getElementById("log in").style.color ="black";
   // document.getElementById("sign up").style.color ="black";


}


function contact() {
   contactus.style.display="block";
   aboutPage.style.display = "none";
   cardMen.style.display = "none";
   cardgirl.style.display = "none";
   mainPage.style.display = "none";
   blogContent.style.display = "none"

   //editing//
   //authmodal.style.display="none";
   document.getElementById("blog").style.color = "black";
   document.getElementById("home").style.color = "black";
   document.getElementById("shop").style.color = "black";
   document.getElementById("about").style.color = "black";
   document.getElementById("contact").style.color="rgb(1, 190, 190)"
   // document.getElementById("log in").style.color ="black";
   // document.getElementById("sign up").style.color ="black";

} 

function showCard(img){
   let newImg = document.getElementById("cartImg");
   newImg.src=img.src;
   document.querySelector(".fullPage").style.display="flex";
   contactus.style.display="none";
   aboutPage.style.display = "none";
   cardMen.style.display = "none";
   cardgirl.style.display = "none";
   mainPage.style.display = "none";
   blogContent.style.display = "none";

   //edit//
   authmodel.style.display="none";



}

// //my js code//

function Login(){

   aboutPage.style.display = "none";
   cardMen.style.display = "none";
   cardgirl.style.display = "none";
   mainPage.style.display = "none";
   blogContent.style.display = "none";
   contactus.style.display="none";
   authmodal.style.display="block";

   document.getElementById("blog").style.color = "black";
   document.getElementById("home").style.color = "black"
   document.getElementById("shop").style.color = "black";
   document.getElementById("about").style.color = "black";
   document.getElementById("contact").style.color="black";
   document.getElementById("login").style.color="rgb(1, 190, 190)";
   document.getElementById("signup").style.color="black";

}

function signup(){

   aboutPage.style.display = "none";
   cardMen.style.display = "none";
   cardgirl.style.display = "none";
   mainPage.style.display = "none";
   blogContent.style.display = "none";
   contactus.style.display="none";
   authmodal.style.display="block";

   document.getElementById("blog").style.color = "black";
   document.getElementById("home").style.color = "black"
   document.getElementById("shop").style.color = "black";
   document.getElementById("about").style.color = "black";
   document.getElementById("contact").style.color="black";
   document.getElementById("login").style.color="black";
   document.getElementById("signup").style.color="rgb(1, 190, 190)";

}
// Add to Cart

function addItem(){
   document.querySelector(".addCart").style.display="block";
   contactus.style.display="none";
   aboutPage.style.display = "none";
   cardMen.style.display = "none";
   cardgirl.style.display = "none";
   mainPage.style.display = "none";
   blogContent.style.display = "none";

 



}
 
function addToCart(){
   alert("Added To Cart");
   location.reload();
}

// my code//

document.addEventListener('DOMContentLoaded', () => {
   
   const signInForm = document.getElementById('sign-in-form');
   const signUpForm = document.getElementById('sign-up-form');
   const loginUsernameInput = document.getElementById('login-username');
   const loginPasswordInput = document.getElementById('login-password');
   const signupUsernameInput = document.getElementById('signup-username');
   const signupEmailInput = document.getElementById('signup-email');
   const signupPasswordInput = document.getElementById('signup-password');
   const loginMessage = document.getElementById('login-message');
   const signupMessage = document.getElementById('signup-message');
   const authModal = document.getElementById('auth-modal');
   const switchToSignUp = document.getElementById('switch-to-sign-up');
   const switchToLogin = document.getElementById('switch-to-login');

   // Show the auth modal
   function showauthModal() {
       authModal.style.display = 'flex';
   }

   // Hide the auth modal
   function hideauthModal() {
       authModal.style.display = 'none';
   }

   // Toggle between sign-in and sign-up forms
   switchToSignUp.addEventListener('click', () => {
       document.querySelector('.sign-in-container').style.display = 'none';
       document.querySelector('.sign-up-container').style.display = 'flex';
   });

   switchToLogin.addEventListener('click', () => {
       document.querySelector('.sign-in-container').style.display = 'flex';
       document.querySelector('.sign-up-container').style.display = 'none';
   });

   // Handle form submission
   signInForm.addEventListener('submit', (event) => {
       event.preventDefault();
       const username = loginUsernameInput.value.trim();
       const password = loginPasswordInput.value.trim();
       if (username === '' || password === '') {
           loginMessage.textContent = 'Please enter both username and password.';
           return;
       }
       loginMessage.textContent = '';
       alert('Log In successful!');
       hideAuthModal(); // Optionally hide the modal on success
   });

   signUpForm.addEventListener('submit', (event) => {
       event.preventDefault();
       const username = signupUsernameInput.value.trim();
       const email = signupEmailInput.value.trim();
       const password = signupPasswordInput.value.trim();
       if (username === '' || email === '' || password === '') {
           signupMessage.textContent = 'Please fill out all fields.';
           return;
       }
       signupMessage.textContent = '';
       alert('Sign Up successful!');
       hideAuthModal(); // Optionally hide the modal on success
   });

   // Example to show the modal (e.g., on button click)
   // document.getElementById('show-auth-modal').addEventListener('click', showAuthModal);
});

