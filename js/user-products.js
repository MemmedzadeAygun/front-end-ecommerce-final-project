const addProductBtn = document.querySelector('.sub-main button');

addProductBtn.addEventListener('click', () => {
    window.location.href = "newProduct.html";
})

let page = 0;
let size = 10;
let totalPages = 0;

let prevBtn = document.getElementById('prev-btn');
let nextBtn = document.getElementById('next-btn');
let pageInfo = document.getElementById('page-info');
let sizeSelect = document.getElementById('size-select');

let data = JSON.parse(localStorage.getItem('response'));
const token = data.token;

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

function fetchProducts() {
    let tableBody = document.getElementById('tbody');
    fetch(`http://195.26.245.5:9505/api/products/myProducts?page=${page}&size=${size}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
        .then(response => {
            return response.json()
        })
        .then(data => {
            console.log(data);

            tableBody.innerHTML = '';

            data.content.forEach(product => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${product.id}</td>
                    <td>${product.brand}</td>
                    <td>${product.model}</td>
                    <td>${categoryMap[product.categoryId]}</td>
                    <td>
                        <img src="${product.imageUrl}" style="width: 100px; height:100px;">
                    </td>
                    <td>${product.price} AZN</td>
                    <td>${product.averageRating}/5</td>
                    <td>
                        <button type="button" class="edit-btn" data-id=${product.id}>Edit</button>
                        <button type="button" class="delete-btn" data-id=${product.id}>Delete</button>
                    </td>

                `;

                tableBody.appendChild(row);

            });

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

prevBtn.addEventListener('click', () => {
    if (page > 0) {
        page--;
        fetchProducts()
    }
})

nextBtn.addEventListener('click', () => {
    if (page + 1 < totalPages) {
        page++;
        fetchProducts()
    }
})

const savedSize = localStorage.getItem('pageSize');
if (savedSize) {
    size = Number(savedSize);
    sizeSelect.value = savedSize;
}

sizeSelect.addEventListener('change', () => {
    size = Number(sizeSelect.value);
    localStorage.setItem('pageSize', size);
    page = 0;
    fetchProducts();
})

fetchCategories().then(fetchProducts);


document.addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn')) {
        let productId = e.target.getAttribute('data-id');
        console.log(productId);
        window.location.href = `newProduct.html?id=${productId}`;
        localStorage.setItem('productId', productId);
    }
})

function deleteProduct(){
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const productId = e.target.getAttribute('data-id');
            console.log(productId);
            
            if (confirm('Silmek istediyinize eminsiniz?')) {
                fetch(`http://195.26.245.5:9505/api/products/delete/${productId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                .then(response => {
                    if (response.ok) {
                        alert('Product delete successfully');
                        e.target.closest('tr').remove();
                    }
                })
            }
        }
    }) 
}

deleteProduct();
