import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaSearch } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">
        <Link to="/">AmazonClone</Link>
      </div>
      <div className="header__search">
        <input type="text" className="header__searchInput" />
        <button className="header__searchButton">
          <FaSearch />
        </button>
      </div>
      <nav className="header__nav">
        <div className="header__navLink">
          <span>Hello, Sign in</span>
          <strong>Account & Lists</strong>
        </div>
        <div className="header__navLink">
          <span>Returns</span>
          <strong>& Orders</strong>
        </div>
        <div className="header__cart">
          <FaShoppingCart />
          <span>Cart</span>
        </div>
      </nav>
    </header>
  );
};

export default Header;