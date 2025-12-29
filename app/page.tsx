"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import {MOVIES} from "./helpers/movies"
import CartModal from "./components/CartModal";
import Login from "./components/Login";

// Add a price to each movie (add price: number to each movie object)


const TABS = [
  { key: "action", label: "Action" },
  { key: "cartoons", label: "Cartoons" },
  { key: "comedy", label: "Comedy" },
  { key: "romance", label: "Romance" },
  { key: "suspense", label: "Suspense" }
];

type MovieCategory = keyof typeof MOVIES;
type Movie = (typeof MOVIES)[MovieCategory][number];

export default function MovieScrappingApp() {
    const [showLogin, setShowLogin] = useState(false);
  useEffect(() => {
    const prev = document.body.style.background;
    document.body.style.background = "#141414";
    return () => {
      document.body.style.background = prev;
    };
  }, []);

  const [tab, setTab] = useState<MovieCategory>("action");
  const [cart, setCart] = useState<Movie[]>([]);
  const [modalMovie, setModalMovie] = useState<Movie | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [loadingBuy, setLoadingBuy] = useState(false);

  // Add to cart with modal confirmation
  const handleAddToCart = (movie: Movie) => setModalMovie(movie);

  const confirmAddToCart = () => {
    if (modalMovie && !cart.find(m => m.title === modalMovie.title)) {
      setCart([...cart, modalMovie]);
    }
    setModalMovie(null);
  };

  const cancelAddToCart = () => setModalMovie(null);

  const removeFromCart = (title: string) => setCart(cart.filter(m => m.title !== title));

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, m) => sum + (m.price || 0), 0);

  const handleBuy = () => {
    setLoadingBuy(true);
    setTimeout(() => {
      setLoadingBuy(false);
      setShowCart(false);
      setShowInvoice(true);
    }, 3000); // 3 segundos de loading
  };

  const closeInvoice = () => {
    setShowInvoice(false);
    setCart([]);
  };

  return (
    <div>
      <h1 className="header">Scrapflix</h1>
      {/* Cart & Login Buttons */}
      <div className="header-buttons" style={{ position: "absolute", top: "2.2rem", right: "2.2rem", display: "flex", gap: "1rem", zIndex: 101 }}>
        <button className="cart-fab" onClick={() => setShowCart(true)}>
          🛒 Cart {cart.length > 0 && <span className="cart-fab-count">{cart.length}</span>}
        </button>
        <button className="cart-fab login-fab" onClick={() => setShowLogin(true)}>
          Login
        </button>
      </div>
        <Login show={showLogin} onClose={() => setShowLogin(false)} />
      <div className="tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`tab-btn${tab === t.key ? " active" : ""}`}
            onClick={() => setTab(t.key as MovieCategory)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="movie-list">
        {MOVIES[tab].map((movie, idx) => (
          <div className="movie-card" key={movie.title + idx}>
            <div className="movie-img-wrap">
              <Image
                src={movie.image}
                alt={movie.title}
                className="movie-img"
                width={300}
                height={450}
                style={{ objectFit: "cover" }}
                unoptimized
              />
            </div>
            <div>
              <div className="movie-title">{movie.title}</div>
              <div className="movie-label"><b>Director:</b> {movie.director}</div>
              <div className="movie-label"><b>Actors:</b> {movie.actors.join(", ")}</div>
              <div className="movie-label"><b>Rating:</b> {movie.rating}</div>
              <div className="movie-label"><b>Country:</b> {movie.country}</div>
              <div className="movie-label"><b>Year:</b> {movie.year}</div>
              <div className="movie-label"><b>Duration:</b> {movie.duration}</div>
              <div className="movie-label"><b>Genre:</b> {movie.genre}</div>
              <div className="movie-label"><b>Price:</b> ${movie.price}</div>
            </div>
            <div style={{ marginTop: "auto", width: "100%", display: "flex", justifyContent: "center" }}>
              <button
                className="cart-btn"
                onClick={() => handleAddToCart(movie)}
                disabled={!!cart.find(m => m.title === movie.title)}
              >
                {cart.find(m => m.title === movie.title) ? "Added" : "Add to cart"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <CartModal
        showCart={showCart}
        cart={cart}
        loadingBuy={loadingBuy}
        total={total}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        handleBuy={handleBuy}
        setShowCart={setShowCart}
      />

      {/* Add to cart modal */}
      {modalMovie && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="modal-title">Add to cart</div>
            <div className="modal-message">
              Do you want to add <b>{modalMovie.title}</b> to your cart?
            </div>
            <div className="modal-actions">
              <button className="modal-btn modal-ok" onClick={confirmAddToCart}>
                OK
              </button>
              <button className="modal-btn modal-cancel" onClick={cancelAddToCart}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice modal */}
      {showInvoice && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="modal-title">Invoice</div>
            <div className="modal-message">
              <b>Thank you for your purchase!</b>
              <ul className="invoice-list">
                {cart.map((movie) => (
                  <li key={movie.title}>
                    {movie.title} - ${movie.price}
                  </li>
                ))}
              </ul>
              <div className="cart-total">
                <span>Total:</span>
                <span>${total}</span>
              </div>
            </div>
            <div className="modal-actions">
              <button className="modal-btn modal-ok" onClick={closeInvoice}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="explanation">
        <h3>How to practice scraping?</h3>
        <ul>
          <li>Use a scraping library (cheerio, BeautifulSoup, etc.) to extract the data.</li>
          <li>Save the data in JSON files (like the example above).</li>
          <li>Import those files into your app and display them in cards like these.</li>
          <li>Never use scraping for commercial purposes without permission!</li>
        </ul>
      </div>
    </div>
  );
}