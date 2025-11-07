import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <div className="product-card__image-container">
            <img src={product.imageUrl} alt={product.name} className="product-card__image" />
        </div>
      </Link>
      <div className="product-card__info">
        <Link to={`/product/${product._id}`} className="product-card__name">
          {product.name}
        </Link>
        <StarRating rating={product.rating} numReviews={product.numReviews} />
        <div className="product-card__price">${product.price.toFixed(2)}</div>
      </div>
    </div>
  );
};

export default ProductCard;