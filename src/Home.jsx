import dress from "./assets/dress.jpg";
import bag from "./assets/bag.jpg";
import shoes from "./assets/shoes.jpg";
import watch from "./assets/watch.jpg";
import shades from "./assets/shades.jpg";
import perfume from "./assets/perfume.jpg";
import background from "./assets/dreamcart-bg.jpg";

const products = [
  { name: "Floral Dress", price: "₹1199", img: dress },
  { name: "Cute Handbag", price: "₹1599", img: bag },
  { name: "Soft Shoes", price: "₹1499", img: shoes },
  { name: "Elegant Watch", price: "₹1999", img: watch },
  { name: "Trendy Shades", price: "₹999", img: shades },
  { name: "Sweet Perfume", price: "₹1599", img: perfume },
];

export default function Home() {
  return (
    <div className="page">
      <header className="header">
        <h1>DreamCart</h1>
        <p>Girly • Soft • asthetic</p>
        <button className="cart-btn">🛒 Cart (1)</button>
      </header>

      <section className="products">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </section>

      <footer className="footer">
        © 2026 DreamCart <br />
        Made with  for Shopping Lovers
      </footer>
    </div>
  );
}
