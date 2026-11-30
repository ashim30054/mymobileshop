let product = {
    id: 100,
    name: "Mobile Phone",
    price: 25000,
    category: "Electronics",
    image: "images/product2.jpg",
    description: "Latest smart phone with good camera"
};

localStorage.setItem("product", JSON.stringify(product));
console.log("Product stored successfully");