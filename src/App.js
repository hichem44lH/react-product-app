import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container, Row, Col, Badge } from 'react-bootstrap';
import './App.css';

// Import product components
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

// Your first name - CHANGE THIS TO YOUR NAME!
// If empty or null, it will show "Hello, there!"
const firstName = "Hichem";  // <-- CHANGE THIS TO YOUR NAME

function App() {
  return (
    <>
      <div className="App">
        {/* Custom Navbar */}
        <nav className="custom-navbar">
          <div className="nav-brand">
            <span className="brand-icon">🛍️</span>
            <span>Product Store</span>
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
          </div>
        </nav>

        {/* Main Content */}
        <Container className="main-container">
          {/* Greeting Message */}
          <div className="greeting-section">
            <h1 className="greeting-text">
              {firstName ? (
                <>
                  Hello, <span className="name-highlight">{firstName}</span>! 👋
                </>
              ) : (
                <>Hello, there! 👋</>
              )}
            </h1>
            <p className="greeting-subtitle">Check out our featured product today</p>
          </div>

          {/* Profile Image - only shows if firstName is provided */}
          {firstName && (
            <div className="profile-section">
              <div className="profile-avatar">
                <img 
                  src={`https://ui-avatars.com/api/?name=${firstName}&background=e74c3c&color=fff&size=128`}
                  alt="Profile"
                  className="avatar-image"
                />
                <span className="online-indicator"></span>
              </div>
              <p className="welcome-back">Welcome back, {firstName}!</p>
            </div>
          )}

          {/* Product Card */}
          <Row className="justify-content-center">
            <Col lg={8} md={10}>
              <Card className="product-card">
                <Row className="g-0">
                  {/* Image Column */}
                  <Col md={5} className="image-column">
                    <Image />
                  </Col>
                  
                  {/* Content Column */}
                  <Col md={7}>
                    <Card.Body className="product-card-body">
                      <div className="card-header-row">
                        <Badge bg="danger" className="category-badge">Electronics</Badge>
                        <Badge bg="success" className="stock-badge">In Stock</Badge>
                      </div>
                      
                      <Name />
                      <Price />
                      <Description />
                      
                      <div className="product-actions">
                        <button className="btn-add-cart">
                          <span className="cart-icon">🛒</span>
                          Add to Cart
                        </button>
                        <button className="btn-wishlist">
                          <span>❤️</span>
                        </button>
                      </div>
                      
                      <div className="product-features">
                        <div className="feature-item">
                          <span className="feature-icon">🚚</span>
                          <span>Free Shipping</span>
                        </div>
                        <div className="feature-item">
                          <span className="feature-icon">↩️</span>
                          <span>30-Day Returns</span>
                        </div>
                        <div className="feature-item">
                          <span className="feature-icon">🛡️</span>
                          <span>2-Year Warranty</span>
                        </div>
                      </div>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>

          {/* Footer Message */}
          <div className="footer-message">
            <p>Built with ❤️ using React & React Bootstrap</p>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;