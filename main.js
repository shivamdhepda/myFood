const showMenu = (navId, toggleId) => {
    const nav = document.getElementById(navId),
    toggle = document .getElementById(toggleId)

    toggle.addEventListener('click', () => {
        nav.classList.toggle('show-menu')
    });
}

showMenu('nav-menu', 'nav-toggle')

const navLink = document.querySelectorAll('.nav_link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')

    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))




const swiperReviews = new Swiper('.rewiews_swiper' ,{
    loop: true,
    spaceBetween: 16,
    grabCursor: true,
    speed:600,

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    autoplay:{
        delay: 3000,
        disableOnINteraction: false,
    }
})




// const stack = document.querySelector(".stack");
// let startX = 0, startY = 0;

// function nextCard() {
//   const active = document.querySelector(".card.active");

//   active.style.transform = "translateY(-260px) rotateX(20deg) scale(0.9)";
//   active.style.opacity = 0;

//   setTimeout(() => {
//     active.style.transform = "";
//     active.style.opacity = "";
//     active.classList.remove("active");
//     stack.appendChild(active);
//     stack.querySelector(".card").classList.add("active");
//   }, 450);
// }

// stack.addEventListener("click", nextCard);

// // Touch swipe
// stack.addEventListener("touchstart", e => {
//   startX = e.touches[0].clientX;
//   startY = e.touches[0].clientY;
// });

// stack.addEventListener("touchend", e => {
//   if (startY - e.changedTouches[0].clientY > 50) nextCard();
// });

// // Mouse swipe
// let mouseDown = false;
// stack.addEventListener("mousedown", e => {
//   mouseDown = true;
//   startY = e.clientY;
// });
// stack.addEventListener("mouseup", e => {
//   if (mouseDown && startY - e.clientY > 60) nextCard();
//   mouseDown = false;
// });




//watch

async function getTime() {
  const res = await fetch(
    "https://worldtimeapi.org/api/timezone/Asia/Kolkata"
  );
  const data = await res.json();

  updateClock(data.datetime);
}

function updateClock(datetime) {
  setInterval(() => {
    const now = new Date(datetime);

    now.setSeconds(now.getSeconds() + 1);
    datetime = now.toISOString();

    const time = now.toLocaleTimeString("en-IN");
    const date = now.toDateString();

    document.getElementById("time").innerText = time;
    document.getElementById("date").innerText = date;
  }, 1000);
}

getTime();




const openBtn = document.getElementById("openBtn");
const overlay = document.getElementById("overlay");
const card = document.querySelector(".card");
const signin = document.getElementById("signin");
const toggle = document.getElementById("modeToggle");

openBtn.onclick = () => {
overlay.classList.add("active");
gsap.to(card,{
scale:1,
rotateX:0,
duration:0.8,
ease:"back.out(1.7)"
});
};

signin.onclick = () => {
gsap.to(card,{
scale:0,
rotateX:90,
duration:0.6,
onComplete:()=>overlay.classList.remove("active")
});
};

overlay.onclick = e =>{
if(e.target === overlay){
overlay.classList.remove("active");
}
};


toggle.onclick = ()=>{
document.body.classList.toggle("dark");
document.body.classList.toggle("light");
toggle.innerHTML = document.body.classList.contains("dark") ? "☀️" : "🌙";
};


function handleGoogle(response){
console.log("Google Token:",response.credential);
alert("Google Login Success");
overlay.classList.remove("active");
}


window.fbAsyncInit = function() {
FB.init({
appId:'YOUR_FACEBOOK_APP_ID',
cookie:true,
xfbml:true,
version:'v18.0'
});
};

function fbLogin(){
FB.login(res=>{
if(res.authResponse){
alert("Facebook Login Success");
overlay.classList.remove("active");
}
},{scope:'email,public_profile'});
}



  
    // Show alert on page load
    window.onload = function() {
      document.getElementById("thankYouBox").style.opacity = "1";
    };

    // Close alert when button is clicked
    function closeAlert() {
      document.getElementById("thankYouBox").style.opacity = "0";
      setTimeout(() => {
        document.getElementById("thankYouBox").style.display = "none";
      }, 300); // Wait for the fade-out effect before hiding
    }
  



    //  Chat box


    const chatBtn = document.getElementById("chatBtn");
const chatbox = document.getElementById("chatbox");
const messages = document.getElementById("messages");
const input = document.getElementById("userInput");

/* NEW SESSION every open */
chatBtn.onclick = ()=>{
  messages.innerHTML="";
  localStorage.removeItem("chat");
  chatbox.classList.add("active");
  botReply("Hi 😊 How can I help you?");
};

/* CLOSE */
function closeChat(){
  chatbox.classList.remove("active");
}

/* SEND MESSAGE */
function sendMsg(){
  if(!input.value.trim()) return;

  addMsg(input.value,"user");
  saveChat();
  input.value="";

  showTyping();

  setTimeout(()=>{
    document.getElementById("typing")?.remove();
    botReply(botLogic(input.value));
  },1200);
}


/* DEMO BOT LOGIC */
function botLogic(msg){
  msg=msg.toLowerCase();
  if(msg.includes("hello")) return "Hello 😊";
  if(msg.includes("name")) return "I'm a smart chatbot 🤖";
  if(msg.includes("help")) return "Sure! How can I help?";
  return "Nice message 👍";
}

/* ADD MESSAGE */
function addMsg(text,type){
  const div=document.createElement("div");
  div.className="msg "+type;
  div.innerText=text;
  messages.appendChild(div);
  messages.scrollTop=messages.scrollHeight;
}

/* BOT MESSAGE */
function botReply(text){
  addMsg(text,"bot");
  saveChat();
}

/* SAVE CHAT */
function saveChat(){
  localStorage.setItem("chat",messages.innerHTML);
}

/* VOICE INPUT */
function startVoice(){
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SpeechRecognition){
    alert("Voice not supported");
    return;
  }
  const recog = new SpeechRecognition();
  recog.lang="en-IN";
  recog.start();
  recog.onresult = e => {
    input.value = e.results[0][0].transcript;
  };
}
function showTyping(){
  const div=document.createElement("div");
  div.className="msg bot typing";
  div.id="typing";
  div.innerHTML='<div class="dots"><span></span><span></span><span></span></div>';
  messages.appendChild(div);
  messages.scrollTop=messages.scrollHeight;
}
const langSelect = document.getElementById("langSelect");
const emojiBox = document.getElementById("emojiBox");

/* Emoji toggle */
function toggleEmoji(){
  emojiBox.style.display =
    emojiBox.style.display === "block" ? "none" : "block";
}
function addEmoji(e){
  input.value += e;
  emojiBox.style.display="none";
}

/* Language based bot reply */
function botLogic(msg){
  const lang = langSelect.value;
  msg = msg.toLowerCase();

  if(lang === "hi"){
    if(msg.includes("hello") || msg.includes("hi")) return "नमस्ते 😊";
    if(msg.includes("name")) return "मैं आपका चैटबोट हूँ 🤖";
    if(msg.includes("help")) return "ज़रूर, बताइए मैं क्या मदद कर सकता हूँ?";
    return "अच्छा लगा सुनकर 👍";
  }else{
    if(msg.includes("hello") || msg.includes("hi")) return "Hello 😊";
    if(msg.includes("name")) return "I am your chatbot 🤖";
    if(msg.includes("help")) return "Sure! How can I help?";
    return "Nice message 👍";
  }
}










