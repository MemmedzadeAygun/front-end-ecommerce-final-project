function login(){
    document.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();

        let formData = new FormData(e.target);
        let user = {};

        for (const [key,value] of formData) {
            user[key] = value;
        }

        fetch(`http://195.26.245.5:9505/api/auth`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(user)
        })
        .then(async response => {
            let data = await response.json();
            if (response.ok) {
                let responseObj = await data.body;
                localStorage.setItem('response', JSON.stringify(responseObj));
                alert('Login oldunuz');
                window.location.href = 'index.html';
            }else{
                let message = data.message;
                alert(message);
            }
        })
    })
}

login();