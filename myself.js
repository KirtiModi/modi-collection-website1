const product = [
    {
        id: 0,
        image: 'img/shirts1.jpg',
        title: 'Solid Casual Shirt',
        price: 1749, // Changed to a number
    },
    {
        id: 1,
        image: 'img/t-shirt.jpg',
        title: 'Casual T Shirt for Men',
        price: 399, // Changed to a number
    },
    {
        id: 2,
        image: 'img/jeans1.jpg',
        title: 'Relaxed Fit Jeans',
        price: 649, // Changed to a number
    },
    {
        id: 3,
        image: 'img/kurta1.jpg',
        title: 'Cotton Casual Short Kurta',
        price: 599, // Changed to a number
    },
    {
        id: 4,
        image: 'img/sarees1.jpg',
        title: 'Kanjivaram Silk Saree ',
        price:  1599, // Changed to a number
    },
    {
        id: 5,
        image: 'img/kurtas21.jpg',
        title: 'Kurta Pant With Dupatta',
        price: 599, // Changed to a number
    },
    {
        id: 6,
        image: 'img/jeans2.jpg',
        title: 'Loose Jeans',
        price: 699, // Changed to a number
    },
    {
        id: 7,
        image: 'img/tops.jpg',
        title: 'Sleeveless Wrap Top ',
        price: 699, // Changed to a number
    },
    {
        id: 8,
        image: 'img/kids1.jpg',
        title: 'Short Frock Baby Princess',
        price: 437, // Changed to a number
    },
    {
        id: 9,
        image: 'img/kids2.jpg',
        title: 'T-Shirt Pant',
        price: 569, // Changed to a number
    },
    {
        id:10,
        image: 'img/kids3.jpg',
        title: 'Kuduzo Girl',
        price: 399, // Changed to a number
    },
    {
        id: 11,
        image: 'img/kids5.jpg',
        title: 'CUTIECRAZE Boy clothing',
        price: 369, // Changed to a number
    }
    

];

const categories = [...new Set(product.map((item) => item))];
let i = 0;

document.getElementById('root').innerHTML = categories.map((item) => {
    const { image, title, price } = item;
    return (
        `<div class='box'>
            <div class='img-box'>
                <img class='images' src=${image} alt="${title}">
            </div>
            <div class='bottom'>
                <p>${title}</p>
                <h2>$${price}.00</h2>
                <button onclick='addtocart(${i++})'>Add to cart</button>
            </div>
        </div>`
    );
}).join('');

var cart = [];

function addtocart(a) {
    cart.push({ ...categories[a] });
    displaycart();
}

function delElement(a) {
    cart.splice(a, 1);
    displaycart();
}

function displaycart() {
    let total = 0;
    document.getElementById("count").innerHTML = cart.length;

    if (cart.length == 0) {
        document.getElementById('cartItem').innerHTML = "Your cart is empty";
        document.getElementById('total').innerHTML = "$0.00";
    } else {
        document.getElementById('cartItem').innerHTML = cart.map((items, j) => {
            const { image, title, price } = items;
            total += price; // Accumulate the total price
            return (
                `<div class='cart-item'>
                    <div class='row-img'>
                        <img class='rowimg' src=${image} alt="${title}">
                    </div>
                    <p style='font-size:12px;'>${title}</p>
                    <h2 style='font-size:15px;'>$${price}.00</h2>
                    <i class='fa-solid fa-trash' onclick='delElement(${j})'></i>
                </div>`
            );
        }).join('');

        // Update the total after mapping through the cart items
        document.getElementById('total').innerHTML = "$" + total.toFixed(2);
    }
}
