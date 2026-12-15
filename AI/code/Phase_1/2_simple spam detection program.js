const emails = [
    "Free money",
    "Spin and earn free money",
    "Free iphone"
];
const spamWords = [];
emails.forEach((email)=>spamWords.push(...email.split(" ")));
function checkSpam(content){
    let isSpam = false;
    content.split(" ").forEach((word)=>{
        if(spamWords.includes(word)){
            isSpam = true;
        }
    })
    return isSpam;
}
console.log(checkSpam("free"));