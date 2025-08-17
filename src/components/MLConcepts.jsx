import React, { useState } from 'react';
import './MLConcepts.css';

const MLConcepts = () => {
  const [activeConcept, setActiveConcept] = useState('overview');

  const concepts = {
    overview: {
      title: "What is Machine Learning?",
      content: `Machine Learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed. 
  It focuses on developing algorithms that can access data and use it to learn for themselves.
  
  Key characteristics:
  • Learning from data
  • Pattern recognition
  • Predictive modeling
  • Continuous improvement
  
  Machine learning is widely applied across industries such as healthcare, finance, marketing, and autonomous systems.`,
      examples: ["Email spam detection", "Recommendation systems", "Image recognition", "Fraud detection"]
    },
    types: {
      title: "Types of Machine Learning",
      content: `There are three main types of machine learning approaches:
  
  1. Supervised Learning: Learning from labeled training data
     - Classification: Categorizing data into classes
     - Regression: Predicting continuous values
  
  2. Unsupervised Learning: Finding patterns in unlabeled data
     - Clustering: Grouping similar data points
     - Dimensionality reduction: Reducing data complexity
  
  3. Reinforcement Learning: Learning through interaction with environment
     - Agent learns optimal actions through rewards/penalties
  
  In addition, hybrid approaches such as semi-supervised learning and self-supervised learning are gaining traction in research.`,
      examples: ["Linear Regression", "K-means clustering", "Q-learning", "Self-supervised NLP models"]
    },
    workflow: {
      title: "ML Workflow",
      content: `The typical machine learning workflow consists of several key steps:
  
  1. Data Collection: Gathering relevant data from various sources
  2. Data Preprocessing: Cleaning, transforming, and preparing data
  3. Feature Engineering: Selecting and creating relevant features
  4. Model Selection: Choosing appropriate algorithms
  5. Training: Teaching the model using training data
  6. Evaluation: Assessing model performance
  7. Deployment: Implementing the model in production
  8. Monitoring: Tracking model performance over time
  9. Iteration: Refining models based on new data and feedback`,
      examples: ["Data cleaning", "Feature scaling", "Cross-validation", "MLOps pipelines"]
    },
    evaluation: {
      title: "Model Evaluation",
      content: `Evaluating machine learning models is crucial for ensuring good performance:
  
  Common Metrics:
  • Accuracy: Percentage of correct predictions
  • Precision: True positives / (True positives + False positives)
  • Recall: True positives / (True positives + False negatives)
  • F1-Score: Harmonic mean of precision and recall
  • ROC-AUC: Area under the receiver operating characteristic curve
  • Mean Absolute Error (MAE) and RMSE: For regression problems
  
  Validation Techniques:
  • Train/Test Split: Dividing data into training and testing sets
  • Cross-Validation: K-fold validation for robust evaluation
  • Holdout Validation: Using a separate validation set
  • Bootstrapping: Resampling technique for confidence intervals`,
      examples: ["Confusion matrix", "ROC curves", "Learning curves", "Error analysis"]
    },
    challenges: {
      title: "Common Challenges in ML",
      content: `Machine learning projects face several challenges:
  
  Data Quality Issues:
  • Insufficient data
  • Noisy or missing data
  • Data imbalance
  • Feature relevance
  
  Technical Challenges:
  • Overfitting: Model performs well on training data but poorly on new data
  • Underfitting: Model is too simple to capture patterns
  • Computational complexity
  • Model interpretability
  
  Business Challenges:
  • Defining clear objectives
  • Measuring success metrics
  • Integration with existing systems
  • Ethical considerations
  • Bias and fairness in decision-making`,
      examples: ["Data augmentation", "Regularization", "Explainable AI", "Fairness-aware ML"]
    },
    applications: {
      title: "Applications of Machine Learning",
      content: `Machine learning has transformed many industries with practical applications:
  
  Healthcare:
  • Disease diagnosis
  • Drug discovery
  • Personalized medicine
  
  Finance:
  • Fraud detection
  • Algorithmic trading
  • Credit scoring
  
  Retail & Marketing:
  • Customer segmentation
  • Recommendation systems
  • Demand forecasting
  
  Technology:
  • Natural Language Processing (chatbots, translation)
  • Computer Vision (face recognition, autonomous vehicles)
  • Speech recognition`,
      examples: ["ChatGPT for NLP", "Netflix recommendations", "Tesla Autopilot"]
    },
    tools: {
      title: "Tools & Frameworks",
      content: `Several tools and frameworks make ML development easier:
  
  Programming Languages:
  • Python (most widely used)
  • R
  • Julia
  
  Frameworks:
  • TensorFlow
  • PyTorch
  • Scikit-learn
  • Keras
  • XGBoost
  
  Platforms:
  • Google Vertex AI
  • AWS SageMaker
  • Azure ML
  • Hugging Face Hub`,
      examples: ["TensorFlow for deep learning", "Scikit-learn for classical ML", "PyTorch for research"]
    },
    future: {
      title: "Future of Machine Learning",
      content: `The field of machine learning is rapidly evolving:
  
  Trends:
  • Generative AI and foundation models
  • Edge AI for IoT devices
  • Explainable and trustworthy AI
  • Automated ML (AutoML)
  • Integration with quantum computing
  
  Impact:
  • Transforming industries with automation
  • Enhancing personalization
  • Driving innovation in healthcare, finance, and education
  • Raising ethical and regulatory considerations`,
      examples: ["ChatGPT & LLMs", "AutoML platforms", "Federated learning"]
    }
  };
  

  return (
    <div className="ml-concepts">
      <div className="container">
        <h1 className="page-title">Machine Learning Concepts</h1>
        <p className="page-subtitle">
          Master the fundamental concepts that form the foundation of machine learning
        </p>

        <div className="concepts-layout">
          <div className="concepts-sidebar">
            <h3>Topics</h3>
            <ul className="concept-list">
              {Object.keys(concepts).map((concept) => (
                <li key={concept}>
                  <button
                    className={`concept-btn ${activeConcept === concept ? 'active' : ''}`}
                    onClick={() => setActiveConcept(concept)}
                  >
                    {concepts[concept].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="concept-content">
            <div className="concept-card">
              <h2>{concepts[activeConcept].title}</h2>
              <div className="concept-text">
                {concepts[activeConcept].content.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
              
              <div className="examples-section">
                <h4>Examples & Applications:</h4>
                <ul className="examples-list">
                  {concepts[activeConcept].examples.map((example, index) => (
                    <li key={index}>{example}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="concept-navigation">
          <button 
            className="btn btn-secondary"
            onClick={() => setActiveConcept('overview')}
          >
            Start Over
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.href = '#algorithms'}
          >
            Next: Explore Algorithms
          </button>
        </div>
      </div>
    </div>
  );
};

export default MLConcepts;
