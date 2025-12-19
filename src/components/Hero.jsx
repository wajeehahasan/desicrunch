const Hero = () => {
  const handleScroll = (e) => {
    e.preventDefault()
    const target = document.querySelector('#products')
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h2>Authentic Desi Street Food</h2>
        <p>Experience the rich flavors of traditional Lahori Pora and Marunda</p>
        <a href="#products" className="btn-primary" onClick={handleScroll}>Order Now</a>
      </div>
    </section>
  )
}

export default Hero

