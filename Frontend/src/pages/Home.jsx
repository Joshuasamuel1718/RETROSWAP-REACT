import { useEffect, useState } from 'react'
import api from '../services/api'
import './home.css'
import { useNavigate, useLocation } from "react-router-dom"

import dressBanner from '../assets/dress-banner.jpg'
import watchbanner from '../assets/watchbanner.jpg'
import laptopbanner from '../assets/Laptopbanner.jpg'
import gamebanner from '../assets/Gamebanner.jpg'
import bookbanner from '../assets/Bookbanner.jpg'

function Home() {

  const navigate = useNavigate()
  const location = useLocation()

  const [products, setProducts] = useState([])
  const [savedProducts, setSavedProducts] = useState([])

  useEffect(() => {

    api.get('/products')
      .then(response => {
        console.log('Products:', response.data)
        setProducts(response.data)
      })
      .catch(error => {
        console.error('Failed to load products:', error)
      })

  }, [])


  // SCROLL TO SELECTED CATEGORY
  useEffect(() => {

    const categoryId = location.state?.category

    if (!categoryId) {
      return
    }

    const timer = setTimeout(() => {

      const element = document.getElementById(
        `category-${categoryId}`
      )

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }

    }, 100)

    return () => clearTimeout(timer)

  }, [location.state])


  const categories = [
    {
      id: 1,
      name: 'Clothing',
      banner: dressBanner
    },
    {
      id: 2,
      name: 'Laptops',
      banner: laptopbanner
    },
    {
      id: 3,
      name: 'Games',
      banner: gamebanner
    },
    {
      id: 4,
      name: 'Books',
      banner: bookbanner
    },
    {
      id: 5,
      name: 'Watches',
      banner: watchbanner
    }
  ]


  return (
    <div className="home-page">

      <header className="home-intro">
        <p className="home-kicker">THE RETROSWAP EDIT</p>
        <h1>Good finds. <em>Great stories.</em></h1>
        <p>Pre-loved pieces, ready for their next chapter.</p>
        <button className="home-explore" onClick={() => document.getElementById(`category-${categories[0].id}`)?.scrollIntoView({ behavior: 'smooth' })}>
          Explore the collection <span aria-hidden="true">↘</span>
        </button>
      </header>

      <nav className="category-shortcuts" aria-label="Browse categories">
        <span>Explore by category</span>
        {categories.map(category => (
          <button key={category.id} onClick={() => document.getElementById(`category-${category.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            {category.name}<span aria-hidden="true"> ↗</span>
          </button>
        ))}
      </nav>

      {categories.map(category => {

        const categoryProducts = products.filter(
          product => product.category === category.id
        )

        if (categoryProducts.length === 0) {
          return null
        }

        return (
          <section
            className="category-section"
            id={`category-${category.id}`}
            key={category.id}
          >

            {/* CATEGORY BANNER */}

            <div className="home-category-heading">
              <span>CURATED FOR YOU</span>
              <h2>{category.name}</h2>
            </div>

            <div className="category-banner">

              <img
                src={category.banner}
                alt={category.name}
              />

            </div>


            {/* PRODUCTS */}

            <div className="products-row">

              {categoryProducts.map(product => (

                <div
                  className="home-product-card"
                  key={product.id}
                  onClick={() =>
                    navigate(`/product/${product.id}`)
                  }
                  tabIndex={0}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      navigate(`/product/${product.id}`)
                    }
                  }}
                >

                  <button
                    className={`home-favourite ${savedProducts.includes(product.id) ? 'is-saved' : ''}`}
                    aria-label={`${savedProducts.includes(product.id) ? 'Remove' : 'Save'} ${product.name}`}
                    aria-pressed={savedProducts.includes(product.id)}
                    onClick={event => {
                      event.stopPropagation()
                      setSavedProducts(previous => previous.includes(product.id)
                        ? previous.filter(id => id !== product.id)
                        : [...previous, product.id])
                    }}
                  >
                    <span aria-hidden="true">{savedProducts.includes(product.id) ? '♥' : '♡'}</span>
                  </button>

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h3>
                    {product.name}
                  </h3>

                  <strong className="price">
                    ₹{product.price}
                  </strong>
                  <span className="home-card-link">Discover this find <span aria-hidden="true">→</span></span>

                </div>

              ))}

            </div>

          </section>
        )

      })}

    </div>
  )
}

export default Home
