import React from "react";

const App: React.FC = () => (
  <>
    <style>{`
      body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
      }
      header {
        background: #222;
        color: white;
        padding: 1rem;
        text-align: center;
      }
      nav ul {
        display: flex;
        justify-content: center;
        list-style: none;
        padding: 0;
      }
      nav ul li {
        margin: 0 15px;
      }
      nav a {
        color: white;
        text-decoration: none;
      }
      .products {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        padding: 20px;
      }
      .product {
        border: 1px solid #ccc;
        padding: 15px;
        text-align: center;
        border-radius: 5px;
      }
      footer {
        background: #222;
        color: white;
        text-align: center;
        padding: 1rem;
        margin-top: 20px;
      }
      @media (max-width: 768px) {
        .products {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      @media (max-width: 480px) {
        nav ul {
          flex-direction: column;
        }
        .products {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
    <header>
      <h1>IT Tech Store</h1>
      <nav>
        <ul>
          <li><a href="#">Laptops</a></li>
          <li><a href="#">Phones</a></li>
          <li><a href="#">Tablets</a></li>
          <li><a href="#">Accessories</a></li>
        </ul>
      </nav>
    </header>
    <section className="products">
      <div className="product">Laptop</div>
      <div className="product">Phone</div>
      <div className="product">Tablet</div>
      <div className="product">Accessory</div>
      <div className="product">Laptop</div>
      <div className="product">Phone</div>
      <div className="product">Tablet</div>
      <div className="product">Accessory</div>
    </section>
    <footer>
      <p>&copy; 2025 IT Tech Store</p>
    </footer>
  </>
);

export default App;

