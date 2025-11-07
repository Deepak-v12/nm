
import React from 'react';
import './CategorySidebar.css';

const CategorySidebar = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <aside className="category-sidebar">
      <h3 className="sidebar-title">Categories</h3>
      <ul className="category-list">
        {categories.map(category => (
          <li 
            key={category}
            className={`category-item ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default CategorySidebar;
