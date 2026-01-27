const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];


// Write your code here
const h1=document.createElement('h1');
const img=document.querySelector('#carousel-img');
h1.textContent="Image Carousel";
img.parentNode.insertBefore(h1, img);

const backwardBtn=document.querySelector('#backward-btn');
const forwardBtn=document.querySelector('#forward-btn');
backwardBtn.textContent="Back";

const autoBackBtn=document.createElement('button');
autoBackBtn.textContent="Auto Back";
autoBackBtn.id = "auto-backward";
const stopBtn=document.createElement('button');
stopBtn.textContent="Stop";
stopBtn.id = "stop";
const autoForwardBtn=document.createElement('button');
autoForwardBtn.textContent="Auto Forward";
autoForwardBtn.id = "auto-forward";

const container=document.createElement('div');
container.classList.add('container');
container.append(autoBackBtn, stopBtn, autoForwardBtn);
document.body.appendChild(container);
container.append(autoBackBtn, backwardBtn, stopBtn, forwardBtn, autoForwardBtn);
document.body.appendChild(container);


let index=0;
forwardBtn.addEventListener('click', () => {
    index++;
    if (index>=(images.length)) {
        index=0;
    }
    img.src=images[index];
});
backwardBtn.addEventListener('click',()=> {
    index--;
    if (index<0) {
        index=images.length-1}
    img.src=images[index];
})

let intervalId=null;
autoBackBtn.addEventListener('click',()=>{
    autoForwardBtn.disabled = true;
    autoBackBtn.disabled = true;
    clearInterval(intervalId); 
    intervalId=setInterval(() => {
    index--;
    if (index<0) {
        index=images.length-1}
    img.src=images[index];
}, 2000);})

autoForwardBtn.addEventListener('click',()=>{
    autoForwardBtn.disabled = true;
    autoBackBtn.disabled = true;
    clearInterval(intervalId); 
    intervalId=setInterval(() => {
    index++;
    if (index>=(images.length)) {
        index=0;
    }
    img.src=images[index];
}, 2000);})

stopBtn.addEventListener('click',()=>{ 
    clearInterval(intervalId);
    autoForwardBtn.disabled = false;
    autoBackBtn.disabled = false;
})