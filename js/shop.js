function getCategories() {
    fetch(`http://195.26.245.5:9505/api/categories`)
        .then(response => {
            return response.json()
        })
        .then(categories => {
            // console.log(categories);

            let categoryDiv = document.querySelector('.shop');

            categories.forEach(category => {
                let pElement = document.createElement('p');
                pElement.textContent = category.name;

                pElement.addEventListener('click', () => {
                    console.log(category.name);

                    filterProductsByCategory(category.name);
                })

                categoryDiv.appendChild(pElement);
            });

        })
}


getCategories();


function getProducts() {

    fetch(`http://195.26.245.5:9505/api/products`)
        .then(response => {
            return response.json();
        })
        .then(products => {
            // console.log(products);

            displayProducts(products);
        })
}

getProducts();



function displayProducts(products) {

    const productsContainer = document.querySelector('.products');
    productsContainer.innerHTML = '';

    products.forEach(element => {
        const product = document.createElement('div');
        product.classList.add('product');
        product.setAttribute('data-id', element.id);

        const product_img = document.createElement('div');
        product_img.classList.add('product-img');

        const img = document.createElement('img');
        img.src = element.imageUrl;

        const product_detail = document.createElement('div');
        product_detail.classList.add('product-detail');

        const model = document.createElement('p');
        model.classList.add('model');
        model.textContent = element.model;

        const price = document.createElement('p');
        price.classList.add('price');
        price.textContent = element.price + '$';

        const rate = document.createElement('p');
        let stars = '';
        for (let i = 0; i < element.averageRating; i++) {
            stars += '<i class="fa-solid fa-star"></i>';
        }
        rate.innerHTML = stars;

        const btn = document.createElement('button');
        btn.textContent = "Add to Cart";
        btn.setAttribute('data-id', element.id);

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            let productId = btn.getAttribute('data-id')
            console.log(productId);
            addToCart(productId);
        })

        product.appendChild(product_img);
        product_img.appendChild(img);
        product.appendChild(product_detail);
        product_detail.appendChild(model);
        product_detail.appendChild(price);
        product_detail.appendChild(rate);
        product.appendChild(btn);
        productsContainer.appendChild(product);
    });
}

let categoryMap = {};

async function fetchCategories() {
    const response = await fetch(`http://195.26.245.5:9505/api/categories`);
    const data = await response.json();
    categoryMap = {};
    data.forEach(category => {
        categoryMap[category.id] = category.name;
    });
    console.log(categoryMap);
}

function filterProductsByCategory(categoryName) {
    fetchCategories();

    fetch(`http://195.26.245.5:9505/api/products`)
        .then(response => {
            return response.json();
        })
        .then(products => {

            const productsDiv = document.querySelector('.products');

            productsDiv.innerHTML = '';


            let filteredProducts = products.filter(product => {
                console.log(categoryMap[product.categoryId]);

                return categoryName === categoryMap[product.categoryId];
            });

            displayProducts(filteredProducts);
        })
}

document.querySelector('.right-side button').addEventListener('click', () => {
    getProducts();
});



let page = 0;
const size = 10;
let totalPages = 0;

let prevBtn = document.getElementById('prev-btn');
let nextBtn = document.getElementById('next-btn');
let pageInfo = document.getElementById('page-info');


function renderProducts(data) {

    const productsContainer = document.querySelector('.products');
    productsContainer.innerHTML = '';

    data.content.forEach(element => {
        const product = document.createElement('div');
        product.classList.add('product');
        product.setAttribute('data-id', element.id);

        const product_img = document.createElement('div');
        product_img.classList.add('product-img');

        const img = document.createElement('img');
        img.src = element.imageUrl;

        const product_detail = document.createElement('div');
        product_detail.classList.add('product-detail');

        const model = document.createElement('p');
        model.classList.add('model');
        model.textContent = element.model;

        const price = document.createElement('p');
        price.classList.add('price');
        price.textContent = element.price + '$';

        const rate = document.createElement('p');
        let stars = '';
        for (let i = 0; i < element.averageRating; i++) {
            stars += '<i class="fa-solid fa-star"></i>';
        }
        rate.innerHTML = stars;

        const btn = document.createElement('button');
        btn.textContent = "Add to Cart";
        btn.setAttribute('data-id', element.id);

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            let productId = btn.getAttribute('data-id')
            console.log(productId);
            addToCart(productId);
        })

        product.appendChild(product_img);
        product_img.appendChild(img);
        product.appendChild(product_detail);
        product_detail.appendChild(model);
        product_detail.appendChild(price);
        product_detail.appendChild(rate);
        product.appendChild(btn);
        productsContainer.appendChild(product);
    });
}

searchProduct()

let ratingValue = 0;

function filterProductsByRating() {
    document.querySelectorAll('.rate p').forEach((rateP, index) => {
        rateP.addEventListener('click', (e) => {
            let rating = 5 - index;
            ratingValue = rating;
            console.log(rating);
            page = 0;
            fetch(`http://195.26.245.5:9505/api/products/filter?rating=${rating}&page=${page}&size=${size}`)
                .then(response => {
                    return response.json()
                })
                .then(data => {
                    console.log(data);
                    renderProducts(data);

                    totalPages = data.totalPages;
                    pageInfo.textContent = `${page + 1} / ${totalPages}`;

                    if (page == 0) {
                        prevBtn.disabled = true;
                    } else {
                        prevBtn.disabled = false;
                    }

                    if (page + 1 >= totalPages) {
                        nextBtn.disabled = true;
                    } else {
                        nextBtn.disabled = false;
                    }
                })
        })
    })
}

filterProductsByRating()

let sortOrder = "asc";

const sortSelect = document.getElementById('sortSelect');

sortSelect.addEventListener('change', () => {
    const value = sortSelect.value;
    sortOrder = value === "priceDesc" ? "desc" : "asc";
    page = 0;
    searchProduct();
});

prevBtn.addEventListener('click', () => {
    if (page > 0) {
        page--;
        if (ratingValue > 0) {
            filterProductsByRating()
        } else {
            searchProduct()
        }
    }
})

nextBtn.addEventListener('click', () => {
    if (page + 1 < totalPages) {
        page++;
        if (ratingValue > 0) {
            filterProductsByRating();
        } else {
            searchProduct();
        }
    }
})

function searchProduct() {

    let searchInputValue = document.getElementById('searchInput').value;

    fetch(`http://195.26.245.5:9505/api/products/filter?search=${searchInputValue}&sortBy=price&page=${page}&size=${size}`)
        .then(response => {
            return response.json()
        })
        .then(data => {
            console.log(data);
            // displayProducts(data);

            let products = data.content || data;

            if (sortOrder === "desc") {
                products = products.slice().sort((a, b) => Number(b.price) - Number(a.price));
            }

            renderProducts({ content: products });

            totalPages = data.totalPages;
            pageInfo.textContent = `${page + 1} / ${totalPages}`;

            if (page == 0) {
                prevBtn.disabled = true;
            } else {
                prevBtn.disabled = false;
            }

            if (page + 1 >= totalPages) {
                nextBtn.disabled = true;
            } else {
                nextBtn.disabled = false;
            }
        })
}

document.addEventListener('click', (e) => {
    if (e.target.closest('.product')) {
        let productId = e.target.closest('.product').getAttribute('data-id');
        console.log(productId);
        window.location.href = `product.html?id=${productId}`;
    }
})

document.querySelector('.card-shopping').addEventListener('click', () => {
    window.location.href = "cart.html";
})

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ productId: +productId, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
}