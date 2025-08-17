import React from 'react';
import './LandingPage.css';

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Master Machine Learning</h1>
          <p className="hero-subtitle">
            Learn the fundamentals of ML, explore popular algorithms, and build your AI knowledge from the ground up
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => onNavigate('concepts')}
            >
              Start Learning
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => onNavigate('algorithms')}
            >
              Explore Algorithms
            </button>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Learn Machine Learning?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Revolution</h3>
              <p>Machine Learning is driving the future of technology and innovation across all industries.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Data Science</h3>
              <p>Learn to extract insights from data and make informed decisions using ML techniques.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💼</div>
              <h3>Career Growth</h3>
              <p>ML skills are in high demand and can significantly boost your career prospects.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>Problem Solving</h3>
              <p>Develop critical thinking skills to solve complex real-world problems.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="learning-path-section">
        <div className="container">
          <h2 className="section-title">Your Learning Journey</h2>
          <div className="path-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>ML Concepts</h3>
                <p>Understand the fundamentals: supervised vs unsupervised learning, training data, models, and evaluation.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Popular Algorithms</h3>
                <p>Explore key algorithms like Linear Regression, Decision Trees, Neural Networks, and more.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Practical Applications</h3>
                <p>Apply your knowledge to real-world problems and build your ML portfolio.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
