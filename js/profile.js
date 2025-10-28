function getUserProfile(){
    const response = JSON.parse(localStorage.getItem('response'));
    const token = response.token;
    // console.log(response.token);

    fetch(`http://195.26.245.5:9505/api/clients/get-details`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    .then(response => {
        return response.json()
    })
    .then(data => {
        console.log(data);
        document.getElementById('user-name').textContent = data.name;
        document.getElementById('user-surname').textContent = data.surname;
        document.getElementById('user-email').textContent = data.email;
        document.getElementById('user-username').textContent = data.username;
    })
    
}

getUserProfile()

const userProductSaleBtn=document.querySelector('.sub-main button');

userProductSaleBtn.addEventListener('click',()=>{
    window.location.href="userProducts.html";
})