
let response = JSON.parse(localStorage.getItem('response'));
// console.log(response);

let username = document.getElementById('user_name');
username.textContent = response.username;

let profileImg=document.querySelector('.profile img');

profileImg.addEventListener('click',()=>{
    window.location.href="profile.html";
})

document.getElementById('shop').addEventListener('click',()=>{
    window.location.href="shop.html";
})

document.querySelector('.card-shopping').addEventListener('click',() => {
    window.location.href = "cart.html";
})