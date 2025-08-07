// const inputslider=document.querySelector("[data-lengthSlider]");
// const lengthdisplay=document.querySelector("[data-lengthNumber]");
// const passworddisplay=document.querySelector("[data-passworddisplay]");
// const copyBtn=document.querySelector("[data-copyicon]");
// const copymsg=document.querySelector("[data-copymsg]");
// const uppercasecheck=document.querySelector("[data-uppercase]");
// const lowercasecheck=document.querySelector("[data-lowercase]");
// const numbercheck=document.querySelector("#number");
// const symbolcheck=document.querySelector("#symbols");
// const indicator=document.querySelector("data-indicator");
// const generatebtn=document.querySelector(".generateButton");
// const allcheckBox=document.querySelectorAll("input[type=checkbox]");

// //initially
// let password="";
// let passwordLength=10;
// let checkCount=1;
// handleSlider();
// setIndicator("#ccc");
// //ye slider ko ui pe dikhane ka kam krega

// //set password length
// function handleSlider(){
//     inputslider.value=passwordLength;
//     lengthdisplay.innerText=passwordLength;

//     const min=inputslider.min;
//     const max=inputslider.max;
//     inputslider.style.backgroundSize=((passwordLength-mi)*100/(max-min))+"% 100%"

// }
// //input parameter vala color set kr deta hai aur shadow bhi
// function setIndicator(color){
//     indicator.style.backgroundColor=color;
//     //shadow
//     indicator.style.boxShadow=`0px 0px 12px 1px ${color}`;
// }

// function getRandomInteger(min,max){
//     return Math.floor(Math.random()*(max-min))+min;

// }

// function generaterandomnumber(){
//     return getRandomInteger(0,9);
// }

// function generatelowercase(){
//     return String.fromCharCode(getRandomInteger(97,123));
// }

// function generateuppercase(){
//     //no nikal ke char bna diya
//     return String.fromCharCode(getRandomInteger(65,91));
// }

// function generatesymbol(){
//     const symbols="!@#$%^&*()_+{}[]:;,.<>?";
//     return symbols.charAt(getRandomInteger(0,symbols.length));
// }



// function calStrength(){
//     let hasUpper=false;
//     let hasLower=false;
//     let hasNumber=false;
//     let hasSymbol=false;
//     //.check property ka use hota hai checked hai kya 
//     if(uppercasecheck.checked) hasUpper=true;
//     if(lowercasecheck.checked) hasLower=true;
//     if(numbercheck.checked) hasNumber=true;
//     if(symbolcheck.checked) hasSymbol=true;
//     if(hasUpper && hasLower && (hasNumber || hasSymbol) && passwordLength>=8){
//         setIndicator("#0f0");       
//     }
//     else if((hasUpper || hasLower) && (hasNumber || hasSymbol) && passwordLength>=6){
//         setIndicator("#ff0");
//     }
//     else{
//         setIndicator("#f00");
//     }
// }
// //tb tk nhi content dikhyenge jb  tk password generate nahi hoga
//  async function copyContent(){
//      //clipboard pe copy krn achahta hu
//     try{
//         await navigator.clipboard.writeText(passworddisplay.value);
//         copymsg.innerText="copied";

//     }
//     catch(e){
//         copymsg.innerText="failed";
//     }
//     //copy wla visible kran chhta hu
//     copymsg.classList.add("active");
//     setTimeout(()=>{
//         copymsg.classList.remove("active");
//     },2000);
   
  
// }

// // check bos pe eventlistener

// function handlecheckboxchange(){
//     checkCount=0;
//     //jha kisi pe tick hua count bdh gya
//     allcheckBox.forEach((checkbox)=>{
//         if(checkbox.checked){
//             checkCount++;
//         }

//     })

//     //special condition
//     if(passwordLength < checkCount){
//         passwordLength=checkCount;
//         handleSlider();
//     }

// }
// allcheckBox.forEach(checkbox=>{
//     checkbox.addEventListener('change',handlecheckboxchange);

// })
// inputslider.addEventListener('input',(e)=>{
//     passwordLength=e.target.value;
//     handleSlider();
// })

// //copy button pe click kiya toh copyContent function chalega    
// copyBtn.addEventListener('click',()=>{
//     if(passworddisplay.value)
//         copyContent();
// })
// //track content ko rkhne ke checkbox pe lidtener lagana pdegga
// generatebtn.addEventListener('click',()=>{
//     if(checkCount<=0) {
//         return ;

//     }
//     if(passwordLength<checkCount){
//         passwordLength=checkCount;
//         handleSlider();
//     }
//     //statinng the journey
//     console.log("start generating password");
//     //ab hm nya password dhudhne ja rha hain
//        password="";
// //     //let put the stuff mentioned by the checkboxes
// //     if(uppercasecheck.checked){
// //         password+=generateuppercase();

// //     }
// //     if(lowercasecheck.checked){
// //         password+=generatelowercase();
        
// //     }
// //     if(symbolcheck.checked){
// //         password+=generatesymbolcheck();
        
// //     }
// //     if(numbercheck.checked){
// //         password+=generatenumbercheck();
        
// //     }



// let  funarr=[];
// if(uppercasecheck.checked){
//     funarr.push(generateuppercase);
// }
// if(lowercasecheck.checked){
//     funarr.push(generatelowercase);
// }
// if(symbolcheck.checked){
//     funarr.push(generatesymbol);
// }

// if(numbercheck.checked){
//     funarr.push(generaterandomnumber);
// }
// console.log("start computlsary addition");


// function shufflePassword(password) {
//     // Fisher-Yates Shuffle
//     let arr = password.split("");
//     for (let i = arr.length - 1; i > 0; i--) {
//         //random j nikal rhe hai
//         let j = Math.floor(Math.random() * (i + 1));
//         //swap kre de rhe hai
//         [arr[i], arr[j]] = [arr[j], arr[i]];
//     }
//     return arr.join("");
// }

// //compulsaRT addition
// for(let i=0;i<funarr.length;i++){
//     let randomindex=getRandomInteger(0,funarr.length);
//     password+=funarr[randomindex]();
// }
// console.log("reaminig addtion done");
// //shuffle the password
// password=shufflePassword(password);
// // show in ui
// passworddisplay.value=password;
// console.log("ui additon done");
// //calculte strength
// calStrength();
// })


const inputslider = document.querySelector("[data-lengthSlider]");
const lengthdisplay = document.querySelector("[data-lengthNumber]");
const passworddisplay = document.querySelector("[data-passworddisplay]");
const copyBtn = document.querySelector("[data-copyicon]");
const copymsg = document.querySelector("[data-copymsg]");
const uppercasecheck = document.querySelector("[data-uppercase]");
const lowercasecheck = document.querySelector("[data-lowercase]");
const numbercheck = document.querySelector("[data-numbers]");
const symbolcheck = document.querySelector("[data-symbols]");
const indicator = document.querySelector("[data-indicator]");
const generatebtn = document.querySelector(".generateButton");
const allcheckBox = document.querySelectorAll("input[type=checkbox]");

let password = "";
let passwordLength = 10;
let checkCount = 0;

handleSlider();
setIndicator("#ccc");

function handleSlider() {
  inputslider.value = passwordLength;
  lengthdisplay.innerText = passwordLength;
  inputslider.style.backgroundSize = ((passwordLength - inputslider.min) * 100 / (inputslider.max - inputslider.min)) + "% 100%";
}

function setIndicator(color) {
  indicator.style.backgroundColor = color;
  indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}

function getRandomInteger(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function generaterandomnumber() {
  return getRandomInteger(0, 10);
}

function generatelowercase() {
  return String.fromCharCode(getRandomInteger(97, 123));
}

function generateuppercase() {
  return String.fromCharCode(getRandomInteger(65, 91));
}

function generatesymbol() {
  const symbols = "!@#$%^&*()_+{}[]:;,.<>?";
  return symbols.charAt(getRandomInteger(0, symbols.length));
}

function calStrength() {
  let hasUpper = uppercasecheck.checked;
  let hasLower = lowercasecheck.checked;
  let hasNumber = numbercheck.checked;
  let hasSymbol = symbolcheck.checked;

  if (hasUpper && hasLower && (hasNumber || hasSymbol) && passwordLength >= 8) {
    setIndicator("#0f0");
  } else if ((hasUpper || hasLower) && (hasNumber || hasSymbol) && passwordLength >= 6) {
    setIndicator("#ff0");
  } else {
    setIndicator("#f00");
  }
}

async function copyContent() {
  try {
    await navigator.clipboard.writeText(passworddisplay.value);
    copymsg.innerText = "Copied!";
  } catch (e) {
    copymsg.innerText = "Failed!";
  }

  copymsg.classList.add("active");
  setTimeout(() => {
    copymsg.classList.remove("active");
  }, 2000);
}

function handlecheckboxchange() {
  checkCount = 0;
  allcheckBox.forEach((checkbox) => {
    if (checkbox.checked) checkCount++;
  });

  if (passwordLength < checkCount) {
    passwordLength = checkCount;
    handleSlider();
  }
}

allcheckBox.forEach((checkbox) => {
  checkbox.addEventListener("change", handlecheckboxchange);
});

inputslider.addEventListener("input", (e) => {
  passwordLength = e.target.value;
  handleSlider();
});

copyBtn.addEventListener("click", () => {
  if (passworddisplay.value) copyContent();
});

generatebtn.addEventListener("click", () => {
  if (checkCount <= 0) return;

  if (passwordLength < checkCount) {
    passwordLength = checkCount;
    handleSlider();
  }

  password = "";
  let funarr = [];

  if (uppercasecheck.checked) funarr.push(generateuppercase);
  if (lowercasecheck.checked) funarr.push(generatelowercase);
  if (symbolcheck.checked) funarr.push(generatesymbol);
  if (numbercheck.checked) funarr.push(generaterandomnumber);

  // Add at least one of each selected
  for (let i = 0; i < funarr.length; i++) {
    password += funarr[i]();
  }

  // Fill rest of the password
  for (let i = funarr.length; i < passwordLength; i++) {
    let randIndex = getRandomInteger(0, funarr.length);
    password += funarr[randIndex]();
  }

  // Shuffle password
  password = shufflePassword(password);
  passworddisplay.value = password;
  calStrength();
});

function shufflePassword(password) {
  let arr = password.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("");
}
