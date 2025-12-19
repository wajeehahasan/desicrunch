import Logo from './Logo'

const Header = ({ cartCount, onCartClick }) => {
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault()
    const target = document.querySelector(targetId)
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <header>
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand" onClick={(e) => handleSmoothScroll(e, '#home')}>
            <Logo size={45} showText={true} />
          </div>
          <ul className="nav-menu">
            <li><a href="#home" onClick={(e) => handleSmoothScroll(e, '#home')}>Home</a></li>
            <li><a href="#products" onClick={(e) => handleSmoothScroll(e, '#products')}>Products</a></li>
            <li><a href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>About</a></li>
            <li><a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact</a></li>
          </ul>
          <div className="cart-icon" onClick={onCartClick}>
            <span id="cart-count">{cartCount}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21h6M5 1h14l-1 6H6L5 1zM5 7l-1 12h16L19 7H5z"/>
            </svg>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header

