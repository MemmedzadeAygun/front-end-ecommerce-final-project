const resp = JSON.parse(localStorage.getItem('response'));
const token = resp.token;

function createProduct() {
    let form = document.getElementById('add-product');

        fetch(`http://195.26.245.5:9505/api/categories`)
        .then(response => {
                return response.json()
        })
        .then(categories => {
            console.log(categories);

            let categorySelect = document.getElementById('categorySelect');

            categories.forEach(category => {
                let option = document.createElement('option');
                option.value = category.id;
                option.textContent = category.name;
                categorySelect.appendChild(option);
            });

        })

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const category_id = +document.getElementById('categorySelect').value;

        const product = {
            brand: document.getElementById('brand').value,
            model: document.getElementById('model').value,
            description: document.getElementById('description').value,
            imageUrl: document.getElementById('img-url').value,
            price: document.getElementById('price').value,
            categoryId: category_id,
        }

        const productId = localStorage.getItem('productId');

        if (productId) {
            updateProduct(product, productId, category_id);
        } else {
            fetch('http://195.26.245.5:9505/api/products', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(product)
            })
                .then(response => {
                    if (response.ok) {
                        alert('Product create successfully');
                        window.location.href = 'userProducts.html';
                    }
                })
        }

    })

}

createProduct()

function editProduct() {

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        fetch(`http://195.26.245.5:9505/api/products/${productId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(response => {
                return response.json()
            })
            .then(data => {
                console.log(data);
                document.getElementById('brand').value = data.brand;
                document.getElementById('model').value = data.model;
                document.getElementById('description').value = data.description;
                document.getElementById('img-url').value = data.imageUrl;
                document.getElementById('price').value = data.price;
    
                let selectedCategory = document.getElementById('categorySelect');
                selectedCategory.value = data.categoryId;
            })        
    }

}

editProduct();

function updateProduct(product, productId, category_id) {
    let form = document.getElementById('add-product');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        fetch(`http://195.26.245.5:9505/api/products`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                id: productId,
                brand: product.brand,
                model: product.model,
                description: product.description,
                imageUrl: product.imageUrl,
                price: product.price,
                categoryId: category_id
            })
        })
        .then(response => {
            if (response.ok) {
                alert('Product update successfully');
                localStorage.removeItem('productId');
                window.location.href = 'userProducts.html';
            }
        })
    })
}