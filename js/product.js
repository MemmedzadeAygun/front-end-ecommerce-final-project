function getProductById() {

    let urlParams = new URLSearchParams(window.location.search);
    let productId = urlParams.get('id');

    if (productId) {
        fetch(`http://195.26.245.5:9505/api/products/${productId}`)
            .then(response => {
                return response.json()
            })
            .then(data => {
                console.log(data);

                let productImg = document.querySelector('.product-image img');
                productImg.src = data.imageUrl;

                productModel = document.querySelector('.right-side h2');
                productModel.textContent = data.model;

                let starsContainer = document.getElementById('star-rating');
                let stars = '';

                if (!data.averageRating || data.averageRating === 0) {
                    for (let i = 1; i <= 5; i++) {
                        stars += `
              <i class="star" data-value="${i}">
                <i class="fa-regular fa-star"></i>
              </i>`;
                    }
                }
                else {
                    for (let i = 1; i <= 5; i++) {
                        if (i <= Math.round(data.averageRating)) {
                            stars += `
                <i class="star" data-value="${i}">
                  <i class="fa-solid fa-star"></i>
                </i>`;
                        } else {
                            stars += `
                <i class="star" data-value="${i}">
                  <i class="fa-regular fa-star"></i>
                </i>`;
                        }
                    }
                }

                starsContainer.innerHTML = stars;

                document.getElementById('price').textContent = data.price + "$";
                document.getElementById('brand').textContent = data.brand;

                createProductRating();
            })
    }
}

getProductById();

function createProductRating() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    const resp = JSON.parse(localStorage.getItem('response'));
    const token = resp.token;

    const stars = document.querySelectorAll('.star');

    stars.forEach(star => {
        star.addEventListener('click', (e) => {
            const rating = parseInt(star.getAttribute('data-value'));

            stars.forEach((s) => {
                const starValue = parseInt(s.getAttribute('data-value'));
                if (starValue <= rating) {
                    s.classList.add('selected')
                } else {
                    s.classList.remove('selected');
                }
            });

            fetch(`http://195.26.245.5:9505/api/ratings`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    rating: rating,
                    productId: parseInt(productId)
                })
            })
        })
    })
}

function addToCart() {
    document.getElementById('add-to-cart').addEventListener('click', (e) => {
        let urlParams = new URLSearchParams(window.location.search);
        let productId = urlParams.get('id');

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingItem = cart.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ productId: +productId, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Product added to cart!");
    })
}

addToCart();

document.querySelector('.card-shopping').addEventListener('click',() => {
    window.location.href = "cart.html";
})