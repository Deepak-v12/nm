import React from 'react';
import { FaStar } from 'react-icons/fa';
import './FilterSidebar.css';

const Star = ({ filled }) => <FaStar color={filled ? '#ffc107' : '#e4e5e9'} />;

const FilterSidebar = ({ categories, setSelectedCategory, setSelectedRating }) => {

  const handleCategoryClick = (category) => {
    setSelectedCategory(prev => prev === category ? '' : category);
  };

  const handleRatingClick = (rating) => {
    setSelectedRating(prev => prev === rating ? 0 : rating);
  };

  return (
    <aside className="filter-sidebar">
      <div className="filter-section">
        <h3>Shop by Category</h3>
        <ul className="filter-list">
          {categories.map(category => (
            <li key={category} onClick={() => handleCategoryClick(category)}>
              {category}
            </li>
          ))}
        </ul>
      </div>
      <div className="filter-section">
        <h3>Avg. Customer Rating</h3>
        <ul className="filter-list">
          <li onClick={() => handleRatingClick(4)}>
            <Star filled={true} /><Star filled={true} /><Star filled={true} /><Star filled={true} /><Star filled={false} /> & Up
          </li>
          <li onClick={() => handleRatingClick(3)}>
            <Star filled={true} /><Star filled={true} /><Star filled={true} /><Star filled={false} /><Star filled={false} /> & Up
          </li>
          <li onClick={() => handleRatingClick(2)}>
            <Star filled={true} /><Star filled={true} /><Star filled={false} /><Star filled={false} /><Star filled={false} /> & Up
          </li>
          <li onClick={() => handleRatingClick(1)}>
            <Star filled={true} /><Star filled={false} /><Star filled={false} /><Star filled={false} /><Star filled={false} /> & Up
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default FilterSidebar;
