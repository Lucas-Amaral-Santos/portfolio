import React from 'react';
import s from './Header.module.css';

function Header() {
  return (
    <header className={s.header}>
      <nav className={s.nav}>
        <a href="#home">HOME</a>
        <a href="#work">WORK</a>
        <a href="#projects">PROJECTS</a>
        <a href="#experience">EXPERIENCE</a>
        <a href="#contact">CONTACT</a>
      </nav>
    </header>
  );
}

export default Header;
