import { useState } from 'react';
import { SITE_LOGO_URL } from '../utils/contants';
const HeaderComponent = () => {
  const [loginText, setLoginText] = useState('Login');
  const handleLoginClick = () => {
    setLoginText(loginText === 'Login' ? 'Logout' : 'Login');
  };
  return (
    <div className="header">
      <div className="logo">
        <img
            src={SITE_LOGO_URL}
          alt="Logo"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
        <div className="login" onClick={handleLoginClick}>
          <button>{loginText}</button>
        </div>
      </div>
    </div>
  );
};

export default HeaderComponent;

        