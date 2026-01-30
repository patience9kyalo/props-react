import './App.css';

const PRODUCTS = [
  {
    id: 'p1',
    name: "Mechanical Keyboard",
    price: 990,
    imageUrl: "https://example.com/kb.jpg",
    discount: 15
  },
  {
    id: 'p2',
    name: "Wireless Mouse",
    price: 450,
    imageUrl: "https://pixabay.com/images/download/x-6920467_1920.jpg",
    discount: null // No badge will show here
  }
];

// Child component: Handles the "How it looks"
function ProductCard({ name, price, imageUrl, discount }) {
  return (
    <div className="card">
      <img src={imageUrl} alt={name} className="product-image" />
      <div className="details">
        <h3>{name}</h3>
        <p className="price">
          Kshs {price} {discount && <span className="badge">-{discount}%</span>}
        </p>
        <button onClick={() => alert(`Added ${name} to cart!`)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function Storefront() {
  return (
    <div className="store-container">
      <h1>Our Shop</h1>
      <div className="product-grid">
        {PRODUCTS.map(product => (
          <ProductCard 
            key={product.id} 
            {...product}     
          />
        ))}
      </div>
    </div>
  );
}