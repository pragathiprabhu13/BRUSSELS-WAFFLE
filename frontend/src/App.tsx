import { useEffect, useState } from "react";
import "./App.css";

type Waffle = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type CartItem = Waffle & {
  quantity: number;
};

function App() {
  const [waffles, setWaffles] = useState<Waffle[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/waffles")
      .then((res) => res.json())
      .then((data) => setWaffles(data));
  }, []);

  const addToCart = (waffle: Waffle) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === waffle.id);

      if (existing) {
        return prev.map((item) =>
          item.id === waffle.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...waffle, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>🧇 Brussels Waffle</h2>
        <div className="cart-icon" onClick={() => setIsCartOpen(true)}>
          🛒 <span>{totalItems}</span>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1>Waffles, Redefined.</h1>
          <p>
            Not just desserts. Experiences layered with chocolate,
            crunch and obsession.
          </p>
        </div>

        <img
          src="http://127.0.0.1:8000/images/triple-choco.png"
          alt="Triple Chocolate Waffle"
          className="hero-image"
        />
      </section>

      {/* MENU */}
      {waffles.map((waffle, index) => (
        <section
          key={waffle.id}
          className={`flavor ${index % 2 !== 0 ? "reverse" : ""}`}
        >
          <img src={waffle.image} alt={waffle.name} />
          <div className="flavor-text">
            <h2>{waffle.name}</h2>
            <p>Premium handcrafted indulgence.</p>
            <span>₹{waffle.price}</span>
            <button
              className="add-btn"
              onClick={() => addToCart(waffle)}
            >
              Add to Cart
            </button>
          </div>
        </section>
      ))}

      {/* CART DRAWER */}
      {isCartOpen && (
        <>
          <div
            className="backdrop"
            onClick={() => setIsCartOpen(false)}
          ></div>

          <div className="cart-drawer">
            <div className="cart-header">
              <h3>Your Cart</h3>
              <button onClick={() => setIsCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty">Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h4>{item.name}</h4>
                      <p>
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                    >
                      –
                    </button>
                  </div>
                ))}

                <div className="cart-footer">
                  <h3>Total: ₹{totalPrice}</h3>
                  <button
                    className="checkout-btn"
                    onClick={() => {
                      alert("🎉 Order placed successfully!");
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;