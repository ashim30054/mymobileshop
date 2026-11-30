let currentUser = localStorage.getItem("currentUser");
document.getElementById("header").innerHTML = `
    <header>
        <h2>MyMobileShop</h2>
        <nav>
            <a href="index.html">Home</a>
            <a href="product.html">Product</a>
            ${
                currentUser ? `<span>Welcome ${currentUser}</span>
                <button onclick="logout()">Logout</button>`
                : `<a href="signup.html">Signup</a>
                <a href="login.html">Login</a>`
            }
        </nav>
    </header>
`;
document.getElementById("footer").innerHTML = `
        <footer>
            <p>MyMobileShop. One stop for all mobiles</p>
        </footer>   
`;
function logout(){
    localStorage.removeItem("currentUser");
    alert("Logged out successfully");
    window.location.href = "index.html";
}