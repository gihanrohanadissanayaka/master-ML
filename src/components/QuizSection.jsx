import React, { useState } from 'react';
import './QuizSection.css';

const QuizSection = ({ algorithmName }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});

  const quizQuestions = {
    linearRegression: [
      {
        question: "What does the slope (m) represent in linear regression?",
        options: [
          "The y-intercept of the line",
          "The rate of change between x and y",
          "The correlation coefficient",
          "The standard error"
        ],
        correct: 1,
        explanation: "The slope represents how much y changes for each unit change in x. It's the rate of change in the relationship."
      },
      {
        question: "What is the main assumption of linear regression?",
        options: [
          "The data must be normally distributed",
          "There must be a linear relationship between variables",
          "The sample size must be large",
          "Variables must be independent"
        ],
        correct: 1,
        explanation: "Linear regression assumes there's a linear relationship between the independent and dependent variables."
      },
      {
        question: "What does R² (R-squared) measure?",
        options: [
          "The correlation between x and y",
          "The proportion of variance explained by the model",
          "The standard error of the estimate",
          "The p-value of the regression"
        ],
        correct: 1,
        explanation: "R² measures how well the regression line fits the data, representing the proportion of variance explained."
      },
      {
        question: "What is the cost function typically used in linear regression?",
        options: [
          "Mean Absolute Error (MAE)",
          "Cross-Entropy Loss",
          "Mean Squared Error (MSE)",
          "Log-Likelihood"
        ],
        correct: 2,
        explanation: "Linear regression commonly uses Mean Squared Error (MSE) as its cost function."
      },
      {
        question: "Which method is often used to minimize the cost function in linear regression?",
        options: [
          "Gradient Descent",
          "Backpropagation",
          "Genetic Algorithms",
          "Reinforcement Learning"
        ],
        correct: 0,
        explanation: "Gradient Descent is commonly used to minimize the cost function in regression tasks."
      },
      {
        question: "What does the y-intercept (b) represent in linear regression?",
        options: [
          "The slope of the line",
          "The error term",
          "The value of y when x = 0",
          "The correlation strength"
        ],
        correct: 2,
        explanation: "The intercept is the predicted value of y when x equals zero."
      },
      {
        question: "Which of these violates the assumptions of linear regression?",
        options: [
          "Independent errors",
          "Constant variance of errors",
          "Nonlinear relationship between x and y",
          "Normally distributed errors"
        ],
        correct: 2,
        explanation: "If the relationship is nonlinear, linear regression assumptions are violated."
      },
      {
        question: "What happens if predictors in linear regression are highly correlated?",
        options: [
          "Overfitting occurs",
          "Multicollinearity issues",
          "Bias increases",
          "The intercept becomes zero"
        ],
        correct: 1,
        explanation: "Multicollinearity occurs when independent variables are highly correlated, making estimates unstable."
      },
      {
        question: "Which technique can help prevent overfitting in linear regression?",
        options: [
          "Bagging",
          "Regularization (Lasso/Ridge)",
          "Data augmentation",
          "Early stopping"
        ],
        correct: 1,
        explanation: "Regularization methods like Lasso and Ridge penalize large coefficients and reduce overfitting."
      },
      {
        question: "What does a negative slope indicate in linear regression?",
        options: [
          "As x increases, y decreases",
          "As x increases, y increases",
          "No relationship",
          "The intercept is negative"
        ],
        correct: 0,
        explanation: "A negative slope means the dependent variable decreases as the independent variable increases."
      }
    ],
  
    logisticRegression: [
      {
        question: "What type of output does logistic regression produce?",
        options: [
          "Continuous values",
          "Binary values (0 or 1)",
          "Probabilities between 0 and 1",
          "Categorical labels"
        ],
        correct: 2,
        explanation: "Logistic regression produces probabilities between 0 and 1, which can then be converted to binary predictions."
      },
      {
        question: "What function transforms linear combinations to probabilities in logistic regression?",
        options: [
          "Linear function",
          "Sigmoid function",
          "ReLU function",
          "Tanh function"
        ],
        correct: 1,
        explanation: "The sigmoid function (1/(1+e^(-z))) transforms any real number to a probability between 0 and 1."
      },
      {
        question: "What is the decision boundary in logistic regression?",
        options: [
          "The line where probability equals 0.5",
          "The maximum probability threshold",
          "The minimum probability threshold",
          "The average probability"
        ],
        correct: 0,
        explanation: "The decision boundary is typically at probability 0.5, where predictions switch from one class to another."
      },
      {
        question: "Which loss function is used in logistic regression?",
        options: [
          "Mean Squared Error",
          "Cross-Entropy (Log Loss)",
          "Hinge Loss",
          "Huber Loss"
        ],
        correct: 1,
        explanation: "Logistic regression uses Cross-Entropy Loss, also known as Log Loss."
      },
      {
        question: "Which optimization method is commonly used in logistic regression?",
        options: [
          "Newton-Raphson",
          "Gradient Descent",
          "Both A and B",
          "Simulated Annealing"
        ],
        correct: 2,
        explanation: "Both Gradient Descent and Newton-Raphson are used to optimize logistic regression."
      },
      {
        question: "What is the logit function in logistic regression?",
        options: [
          "Log(odds) = ln(p / (1 - p))",
          "p * (1 - p)",
          "e^x",
          "1 / (1 + e^-x)"
        ],
        correct: 0,
        explanation: "The logit is the natural log of odds: ln(p / (1 - p))."
      },
      {
        question: "Why is logistic regression preferred over linear regression for classification?",
        options: [
          "It handles continuous outputs better",
          "It outputs probabilities and prevents values outside [0,1]",
          "It is always more accurate",
          "It requires less data"
        ],
        correct: 1,
        explanation: "Logistic regression ensures predictions are probabilities between 0 and 1."
      },
      {
        question: "Which regularization techniques are often applied to logistic regression?",
        options: [
          "Lasso (L1) and Ridge (L2)",
          "Dropout",
          "Data augmentation",
          "Bootstrap aggregation"
        ],
        correct: 0,
        explanation: "L1 and L2 regularization help prevent overfitting in logistic regression."
      },
      {
        question: "What kind of problem is logistic regression best suited for?",
        options: [
          "Regression problems",
          "Binary classification problems",
          "Clustering problems",
          "Time series forecasting"
        ],
        correct: 1,
        explanation: "Logistic regression is mainly used for binary classification tasks."
      },
      {
        question: "How can logistic regression be extended to handle multiple classes?",
        options: [
          "By using softmax regression",
          "By adding more hidden layers",
          "By clustering the data first",
          "By averaging multiple models"
        ],
        correct: 0,
        explanation: "Softmax regression (multinomial logistic regression) generalizes logistic regression to multiple classes."
      }
    ],
  
    kmeans: [
      {
        question: "What is the main goal of K-means clustering?",
        options: [
          "To classify data into known categories",
          "To find natural groupings in data",
          "To predict future values",
          "To reduce dimensionality"
        ],
        correct: 1,
        explanation: "K-means aims to find natural groupings or clusters in data without prior knowledge of categories."
      },
      {
        question: "What does the 'K' in K-means represent?",
        options: [
          "The number of iterations",
          "The number of clusters",
          "The number of features",
          "The convergence threshold"
        ],
        correct: 1,
        explanation: "K represents the number of clusters you want to create from the data."
      },
      {
        question: "How does K-means assign points to clusters?",
        options: [
          "Randomly",
          "Based on the closest centroid",
          "Based on feature importance",
          "Based on data density"
        ],
        correct: 1,
        explanation: "K-means assigns each point to the cluster with the nearest centroid (center point)."
      },
      {
        question: "What distance metric is commonly used in K-means?",
        options: [
          "Cosine similarity",
          "Euclidean distance",
          "Manhattan distance",
          "Hamming distance"
        ],
        correct: 1,
        explanation: "K-means commonly uses Euclidean distance to assign points to clusters."
      },
      {
        question: "What problem can occur if K is set too high?",
        options: [
          "Underfitting",
          "Overfitting",
          "Empty clusters",
          "Slow convergence"
        ],
        correct: 1,
        explanation: "Too many clusters can cause overfitting and meaningless groupings."
      },
      {
        question: "Which method helps choose the best value of K?",
        options: [
          "Elbow method",
          "Gradient descent",
          "Bootstrap method",
          "Dropout method"
        ],
        correct: 0,
        explanation: "The elbow method is commonly used to find the optimal number of clusters."
      },
      {
        question: "What is a limitation of K-means?",
        options: [
          "Works only on categorical data",
          "Requires labeled data",
          "Sensitive to initial centroid placement",
          "Cannot handle numeric data"
        ],
        correct: 2,
        explanation: "K-means is sensitive to the initial placement of centroids, which can affect results."
      },
      {
        question: "Which algorithm is often used to improve centroid initialization in K-means?",
        options: [
          "Random Forest",
          "K-means++",
          "Gradient Boosting",
          "Naive Bayes"
        ],
        correct: 1,
        explanation: "K-means++ improves centroid initialization, leading to better clustering performance."
      },
      {
        question: "What type of learning does K-means belong to?",
        options: [
          "Supervised learning",
          "Unsupervised learning",
          "Reinforcement learning",
          "Semi-supervised learning"
        ],
        correct: 1,
        explanation: "K-means is an unsupervised learning algorithm."
      },
      {
        question: "What happens when clusters have non-spherical shapes?",
        options: [
          "K-means still performs well",
          "K-means struggles to group correctly",
          "Clusters become identical",
          "K automatically adjusts"
        ],
        correct: 1,
        explanation: "K-means assumes spherical clusters, so it struggles with complex cluster shapes."
      }
    ],
  
    decisionTree: [
      {
        question: "What is the primary goal of a decision tree?",
        options: [
          "To minimize prediction error",
          "To create interpretable decision rules",
          "To handle missing data",
          "To reduce computational complexity"
        ],
        correct: 1,
        explanation: "Decision trees create interpretable decision rules by splitting data based on feature values."
      },
      {
        question: "What metric is commonly used to determine the best split in a decision tree?",
        options: [
          "Accuracy",
          "Information Gain",
          "Mean Squared Error",
          "F1 Score"
        ],
        correct: 1,
        explanation: "Information Gain measures how much a split reduces uncertainty (entropy) in the data."
      },
      {
        question: "What is entropy in the context of decision trees?",
        options: [
          "A measure of data impurity",
          "A measure of model complexity",
          "A measure of prediction accuracy",
          "A measure of feature importance"
        ],
        correct: 0,
        explanation: "Entropy measures the impurity or uncertainty in a dataset. Lower entropy means more pure/less uncertain data."
      },
      {
        question: "What is the main advantage of decision trees?",
        options: [
          "High accuracy on complex datasets",
          "Fast training and prediction",
          "Easy to interpret and visualize",
          "Handles high-dimensional data well"
        ],
        correct: 2,
        explanation: "Decision trees are easy to interpret and visualize, making them popular for explainable AI applications."
      },
      {
        question: "What is a common problem with deep decision trees?",
        options: [
          "Underfitting",
          "Overfitting",
          "Slow prediction",
          "High memory usage"
        ],
        correct: 1,
        explanation: "Deep decision trees can overfit the training data, capturing noise instead of true patterns."
      },
      {
        question: "Which technique is used to reduce overfitting in decision trees?",
        options: [
          "Pruning",
          "Dropout",
          "Early stopping",
          "Boosting"
        ],
        correct: 0,
        explanation: "Pruning removes unnecessary branches, reducing overfitting."
      },
      {
        question: "What type of problems can decision trees handle?",
        options: [
          "Only classification",
          "Only regression",
          "Both classification and regression",
          "Only clustering"
        ],
        correct: 2,
        explanation: "Decision trees can be used for both classification and regression tasks."
      },
      {
        question: "Which splitting criterion is often used for classification trees?",
        options: [
          "Gini Index",
          "Mean Absolute Error",
          "Variance Reduction",
          "AIC"
        ],
        correct: 0,
        explanation: "The Gini Index is a common impurity measure for classification trees."
      },
      {
        question: "What happens if we allow a decision tree to grow without restriction?",
        options: [
          "It generalizes better",
          "It underfits",
          "It overfits the data",
          "It ignores irrelevant features"
        ],
        correct: 2,
        explanation: "Unrestricted trees overfit by memorizing the training data."
      },
      {
        question: "Which ensemble method builds multiple decision trees?",
        options: [
          "Random Forest",
          "Naive Bayes",
          "K-means",
          "SVM"
        ],
        correct: 0,
        explanation: "Random Forest is an ensemble method that combines many decision trees."
      }
    ],

    mlp: [
      {
        question: "What is a Multi-Layer Perceptron (MLP)?",
        options: [
          "A single-layer neural network",
          "A neural network with one or more hidden layers",
          "A clustering algorithm",
          "A decision tree-based model"
        ],
        correct: 1,
        explanation: "An MLP is a feedforward neural network with at least one hidden layer between input and output layers."
      },
      {
        question: "What activation function is most commonly used in hidden layers of MLPs?",
        options: [
          "Sigmoid",
          "ReLU",
          "Linear",
          "Step function"
        ],
        correct: 1,
        explanation: "ReLU is widely used in hidden layers because it helps mitigate vanishing gradient problems."
      },
      {
        question: "What is the main role of the output layer in an MLP?",
        options: [
          "To extract features",
          "To transform inputs into final predictions",
          "To perform gradient descent",
          "To initialize weights"
        ],
        correct: 1,
        explanation: "The output layer maps the last hidden layer’s features to the desired prediction (e.g., classification labels)."
      },
      {
        question: "Which algorithm is commonly used to train MLPs?",
        options: [
          "K-means",
          "Gradient Descent with Backpropagation",
          "Random Forest",
          "Genetic Algorithms"
        ],
        correct: 1,
        explanation: "MLPs are typically trained using Gradient Descent with Backpropagation to adjust weights."
      },
      {
        question: "What is backpropagation in MLP training?",
        options: [
          "A method to initialize weights",
          "A forward pass of data",
          "An algorithm to compute gradients and update weights",
          "A way to increase learning rate"
        ],
        correct: 2,
        explanation: "Backpropagation computes gradients of the loss with respect to weights and updates them using optimization."
      },
      {
        question: "What problem can occur if the learning rate is too high in MLP training?",
        options: [
          "The model converges slowly",
          "The model may diverge and fail to converge",
          "The gradients vanish",
          "The weights remain unchanged"
        ],
        correct: 1,
        explanation: "If the learning rate is too high, weight updates overshoot and the model may fail to converge."
      },
      {
        question: "Which technique can help prevent overfitting in MLPs?",
        options: [
          "Dropout",
          "Batch Normalization",
          "Early Stopping",
          "All of the above"
        ],
        correct: 3,
        explanation: "Dropout, batch normalization, and early stopping are all widely used to prevent overfitting."
      },
      {
        question: "What does the term 'universal approximator' mean in relation to MLPs?",
        options: [
          "MLPs can perfectly memorize any dataset",
          "MLPs can approximate any continuous function with enough neurons",
          "MLPs can cluster data into groups",
          "MLPs always achieve 100% accuracy"
        ],
        correct: 1,
        explanation: "With enough hidden neurons, MLPs can approximate any continuous function — this is known as the universal approximation theorem."
      },
      {
        question: "What happens if an MLP uses only linear activation functions in all layers?",
        options: [
          "It behaves like a deep non-linear model",
          "It collapses to a single linear model",
          "It performs clustering",
          "It becomes a decision tree"
        ],
        correct: 1,
        explanation: "If only linear activations are used, the MLP reduces to a single linear transformation, losing its ability to model complex patterns."
      },
      {
        question: "Which optimization technique is commonly used in modern MLPs for faster convergence?",
        options: [
          "Stochastic Gradient Descent (SGD) with Momentum",
          "Naive Gradient Descent",
          "Genetic Algorithms",
          "Simulated Annealing"
        ],
        correct: 0,
        explanation: "Optimizers like SGD with Momentum, Adam, or RMSProp are widely used to speed up convergence in MLPs."
      }
    ]
  };
  

  const questions = quizQuestions[algorithmName] || [];
  
  const handleAnswerSelect = (answerIndex) => {
    setUserAnswers({ ...userAnswers, [currentQuestion]: answerIndex });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateScore();
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, index) => {
      if (userAnswers[index] === q.correct) {
        correct++;
      }
    });
    setScore(correct);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setUserAnswers({});
  };

  if (!algorithmName || questions.length === 0) {
    return (
      <div className="quiz-section">
        <p>No quiz available for this algorithm yet.</p>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="quiz-section">
        <div className="quiz-results">
          <h4>Quiz Results</h4>
          <div className="score-display">
            <h3>Your Score: {score}/{questions.length}</h3>
            <p className="score-percentage">
              {Math.round((score / questions.length) * 100)}%
            </p>
            <div className="score-feedback">
              {score === questions.length && "🎉 Perfect! You've mastered this algorithm!"}
              {score >= questions.length * 0.8 && score < questions.length && "👍 Great job! You have a solid understanding."}
              {score >= questions.length * 0.6 && score < questions.length * 0.8 && "✅ Good work! Review the concepts to improve further."}
              {score < questions.length * 0.6 && "📚 Keep studying! Review the algorithm concepts and try again."}
            </div>
          </div>
          
          <div className="question-review">
            <h5>Question Review:</h5>
            {questions.map((q, index) => (
              <div key={index} className={`review-item ${userAnswers[index] === q.correct ? 'correct' : 'incorrect'}`}>
                <div className="review-question">
                  <strong>Q{index + 1}:</strong> {q.question}
                </div>
                <div className="review-answer">
                  <strong>Your Answer:</strong> {q.options[userAnswers[index] || 0]}
                </div>
                {userAnswers[index] !== q.correct && (
                  <div className="review-correct">
                    <strong>Correct Answer:</strong> {q.options[q.correct]}
                  </div>
                )}
                <div className="review-explanation">
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              </div>
            ))}
          </div>
          
          <button className="btn btn-primary" onClick={resetQuiz}>
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="quiz-section">
      <div className="quiz-header">
        <h4>Test Your Knowledge: {algorithmName.replace(/([A-Z])/g, ' $1').trim()}</h4>
        <div className="quiz-progress">
          Question {currentQuestion + 1} of {questions.length}
        </div>
      </div>

      <div className="question-container">
        <div className="question">
          <h5>{currentQ.question}</h5>
        </div>

        <div className="options">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${userAnswers[currentQuestion] === index ? 'selected' : ''}`}
              onClick={() => handleAnswerSelect(index)}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>

        <div className="quiz-navigation">
          <button 
            className="btn btn-secondary"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            Previous
          </button>
          
          <button 
            className="btn btn-primary"
            onClick={handleNext}
            disabled={userAnswers[currentQuestion] === undefined}
          >
            {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizSection;
