import ProductCard from './ProductCard'

const products = [
  {
    id: 'lahori-pora',
    name: 'Lahori Pora',
    description: 'Authentic Lahori-style grilled meat, marinated with traditional spices and cooked to perfection.',
    price: 12.99,
    emoji: '🍖'
  },
  {
    id: 'marunda',
    name: 'Marunda',
    description: 'Delicious marunda, a traditional street food delicacy with authentic flavors and spices.',
    price: 10.99,
    emoji: '🍗'
  }
]

const Products = ({ onAddToCart }) => {
  return (
    <section id="products" className="products-section">
      <div className="container">
        <h2 className="section-title">Our Products</h2>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products

