import React from 'react';
import { NavLink } from 'react-router-dom';

type LogoProps = {
  className?: string;
};

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <div className={className}>
      <NavLink to='/' className='logo-link'>
          {'Лого'}
      </NavLink>
    </div>
  );
};

export default Logo;
