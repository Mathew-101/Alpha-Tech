var immslider = document.getElementById("immslider");

var images = new Array(
    "web-design.jpg",
    "future-webdesign.jpg",
    "UI-vs-UX.png",
    "Graphic-Design-Perth.jpg",
);
var len = images.length
var i = 0;

function slider(){
    if( i > len-1){
     i = 0;}
     immslider.src = images[i]
     i++;

     setTimeout('slider()',6000)
}

// darkmode
const btn =
document.getElementById('themeToggle');
const body = document.body;

function setInitialTheme() {
    const saved = 
    localStorage.getItem('theme');
    if (saved === 'dark'|| ( !saved 
    &&
window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.classList.add('dark');
    btn.textContent = 'Light Mode';
}
}

btn.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = 
body.classList.contains('dark');
     btn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
     localStorage.setItem('theme', isDark ? 'Dark' : 'Light');
});
    setInitialTheme();

    // form
function validateForm() {
  const name = document.forms["contactForm"]["name"].value;
  const email = document.forms["contactForm"]["email"].value;
  const address = document.forms["contactForm"]["address"].value;
  const template = document.forms["contactForm"]["template"].value;
  const date = document.forms["contactForm"]["date"].value;
  const type = document.forms["contactForm"]["type"].value;
  if (!name || !email || !address || !template || !date || !type) {
    alert("Please fill out all fields.");
    return false;
  }
  alert("Message sent successfully!");
  return true;
}
// onclick alert
function toclick(){
    alert('You clicked the Button!');
}

function sub(){
    document.getElementById('sub').innerHTML= "Ordered";
    document.getElementById('sub').style.color='black';
}