async function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    if (cart.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center">Your cart is empty</td></tr>`;
        document.querySelector(".cart-subtotal").textContent = "Subtotal: $0.00";
        return;
    }

    const productPromises = cart.map(item =>
        fetch(`http://195.26.245.5:9505/api/products/${item.productId}`).then(res => res.json())
    );

    const products = await Promise.all(productPromises);

    let total = 0;

    products.forEach((data, index) => {
        const element = cart[index];
        const itemSubtotal = element.quantity * data.price;
        total += itemSubtotal;

        const tr = document.createElement("tr");
        tr.innerHTML = `
                <td>
                    <img src="${data.imageUrl}" style="width: 80px; height: 70px; object-fit: cover;">
                    ${data.model}
                </td>
                <td>${data.price}$</td>
                <td>
                    <input type="number" value="${element.quantity}" min="1"
                        data-index="${index}" class="form-control quantity-input" style="width: 60px;">
                </td>
                <td>${itemSubtotal.toFixed(2)}$</td>
                <td>
                    <button class="btn btn-danger btn-sm remove-btn" data-index="${index}">Remove</button>
                </td>
            `;
        tbody.appendChild(tr);


        document.getElementById('sub-total').innerHTML = total;
        document.getElementById('total').innerHTML = total;
    });


    document.querySelectorAll(".quantity-input").forEach(input => {
        input.addEventListener("change", (e) => {
            const index = e.target.getAttribute("data-index");
            cart[index].quantity = parseInt(e.target.value);
            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();
        });
    });

    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const index = e.target.getAttribute("data-index");
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            displayCart();
        });
    });
}

displayCart();
