import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import StarRating from '../components/StarRating';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="product-detail-page">
      <div className="product-detail__image-column">
        <img src={product.imageUrl} alt={product.name} className="product-detail__image" />
      </div>
      <div className="product-detail__info-column">
        <h1>{product.name}</h1>
        <p className="product-detail__brand">Brand: {product.brand}</p>
        <StarRating rating={product.rating} numReviews={product.numReviews} />
        <hr />
        <div className="product-detail__price">
          <span>Price:</span>
          <span className="product-detail__price-value">${product.price.toFixed(2)}</span>
        </div>
        <hr />
        <h2>About this item</h2>
        <p className="product-detail__description">{product.description}</p>
      </div>
      <div className="product-detail__buy-box-column">
        <div className="buy-box">
            <div className="buy-box__price">${product.price.toFixed(2)}</div>
            <p>FREE delivery</p>
            <p>In Stock.</p>
            <button className="buy-box__add-to-cart-btn">Add to Cart</button>
            <button className="buy-box__buy-now-btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;