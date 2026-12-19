
import { useState } from "react";

// Load all product images from the products folder
const productImages = import.meta.glob(
  "../assets/products/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const getImage = (filename) =>
  productImages[`../assets/products/${filename}`] || "";

const products = [
  {
    name: "Liquid Jaggery",
    description: "Natural Sweetness",
    image: "liquid-jaggary.jpeg",
    sizesImage: "liquid-jaggary-sizes.jpeg",
    sizes: ["500 gm", "1 kg"],
  },
  {
    name: "Baji Mix Masala",
    description: "Spicy Blend",
    image: "baji-mix-masala.jpeg",
  },
  {
    name: "White Pepper",
    description: "Mild Spice",
    image: "white-pepper.jpeg",
  },
  {
    name: "Areca Nut / Supari",
    description: "Natural Nut",
    image: "supari.jpeg",
  },
  {
    name: "Jamun Seed Powder",
    description: "Herbal Goodness",
    image: "jamun-seed-powder.jpeg",
  },
  {
    name: "Dry Banana",
    description: "Dried Fruit",
    image: "dry-banana.jpeg",
  },
  {
    name: "Dried Green Chillies",
    description: "Fiery Flavour",
    image: "dried-green-chillies.jpeg",
  },
  {
    name: "Jal Jeera",
    description: "Tangy Concentrate",
    image: "jaljeera.jpeg",
  },
  {
    name: "Kokum Kadi",
    description: "Traditional Delight",
    image: "kokum-kadi.jpeg",
  },
  {
    name: "Amla Juice",
    description: "Vitamin Rich",
    image: "amla-juice.jpeg",
  },
  {
    name: "Lemon Ginger Mix",
    description: "Citrus Zest",
    image: "lemon-ginger.jpeg",
  },
  {
    name: "Kokum Juice",
    description: "Refreshing Drink",
    image: "kokum-juice.jpeg",
  },
  {
    name: "Brahmi Juice",
    description: "Herbal Extract",
    image: "bramhi-juice.jpeg",
  },
  {
    name: "Honey",
    description: "Pure Sweetness",
    image: "honey.jpeg",
    sizesImage: "honey-sizes.jpeg",
    sizes: ["50 ml", "100 ml", "200 ml", "250 ml", "500 ml", "1 L"],
  },
  {
    name: "Cloves",
    description: "Aromatic Spice",
    image: "cloves.jpeg",
  },
  {
    name: "Masala",
    description: "Flavour Blend",
    image: "masala.jpeg",
  },
  {
    name: "Sambar Masala",
    description: "Traditional Blend",
    image: "sambar-masala.jpeg",
  },
  {
    name: "Peanut Chutney",
    description: "Nutty Flavour",
    image: "peanut-chutney.jpeg",
  },
  {
    name: "Red Chilli Powder",
    description: "Bold Heat",
    image: "red-chilli-powder.jpeg",
  },
  {
    name: "Turmeric Powder",
    description: "Golden Spice",
    image: "turmeric-powder.jpeg",
  },
  {
    name: "Awala Candy",
    description: "Sweet Amla",
    image: "awala-candy.jpeg",
  },
  {
    name: "Jackfruit Papad",
    description: "Crispy Snack",
    image: "jackfruit-papad.jpeg",
  },
];

const PRODUCTS_PER_PAGE = 9;

function Products() {
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);

  const startIndex = currentPage * PRODUCTS_PER_PAGE;

  const visibleProducts = products.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  return (
    <section className="products" id="products">
      <div className="products-heading">
        <p className="products-label">OUR COLLECTION</p>
        <h2>Our Products</h2>
        <p>
          Explore our range of carefully selected products,
          bringing natural goodness and traditional flavours to you.
        </p>
      </div>

      <div className="products-grid">
        {visibleProducts.map((product) => (
          <div className="product-card" key={product.name}>
            <div className="product-image">
              <img
                src={getImage(product.image)}
                alt={product.name}
              />
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>

              {product.sizesImage && (
                <button
                  className="view-sizes-button"
                  onClick={() => setSelectedProduct(product)}
                >
                  View Available Sizes ↗
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="products-pagination">
        <button
          onClick={() => setCurrentPage((page) => page - 1)}
          disabled={currentPage === 0}
          aria-label="Previous products"
        >
          ← Previous
        </button>

        <span>
          Page {currentPage + 1} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((page) => page + 1)}
          disabled={currentPage === totalPages - 1}
          aria-label="Next products"
        >
          Next →
        </button>
      </div>

      {selectedProduct && (
        <div
          className="sizes-modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="sizes-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProduct.name} available sizes`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="sizes-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
            >
              ×
            </button>

            <p className="products-label">AVAILABLE SIZES</p>

            <h2>{selectedProduct.name}</h2>

            <div className="sizes-modal-image">
              <img
                src={getImage(selectedProduct.sizesImage)}
                alt={`${selectedProduct.name} size options`}
              />
            </div>

            <div className="available-sizes">
              {selectedProduct.sizes.map((size) => (
                <span key={size}>{size}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Products;
