import React, { useState } from "react";
import "./App.css";

function App() {
  const foods = [
    {
      id: 1,
      name: "Chicken Burger",
      price: 150,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500"
    },
    {
      id: 2,
      name: "Pizza",
      price: 190,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
      id: 3,
      name: "French Fries",
      price: 100,
      image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500"
    },
    {
      id: 4,
      name: "Sandwich",
      price: 120,
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (food) => {
    const existing = cart.find(item => item.id === food.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div>
      <header>
        <h1>🍔 Foodie Hub🍔</h1>
        <p>Delicious Food Delivered Fast</p>
      </header>

      <h2 className="heading">Our Food Menu</h2>

      <div className="food-container">
        {foods.map(food => (
          <div className="food-card" key={food.id}>
            <img src={food.image} alt={food.name} />
            <h3>{food.name}</h3>
            <p>₹{food.price}</p>
            <button onClick={() => addToCart(food)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>🛒 Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty!</p>
        ) : (
          cart.map(item => (
            <div className="cart-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))
        )}

        <h3>Total Amount: ₹{total}</h3>

        <button
          className="order-btn"
          disabled={cart.length === 0}
          onClick={() => alert("Your order has been placed!")}
        >
          Place Order
        </button>
      </div>

      <footer>
        <p>© 2026 Foodie Hub | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
