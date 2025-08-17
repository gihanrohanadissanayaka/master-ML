import React, { useState, useEffect } from 'react';
import './Algorithms.css';
import QuizSection from './QuizSection';

const Algorithms = () => {
  const [selectedCategory, setSelectedCategory] = useState('supervised');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [demoData, setDemoData] = useState({});
  const [userInputs, setUserInputs] = useState({});
  const [calculations, setCalculations] = useState({});
  const [showDemo, setShowDemo] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  // Sample datasets for different algorithms
  const sampleDatasets = {
    linearRegression: {
      x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      y: [2.1, 3.8, 5.2, 7.1, 8.9, 10.5, 12.3, 14.1, 15.8, 17.5],
      description: "House prices vs. square footage (in thousands)"
    },
    logisticRegression: {
      x: [0.5, 1.2, 2.1, 3.0, 3.8, 4.5, 5.2, 6.0, 6.8, 7.5],
      y: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
      description: "Student study hours vs. pass/fail (0=fail, 1=pass)"
    },
    kmeans: {
      x: [1, 2, 3, 8, 9, 10, 15, 16, 17, 22, 23, 24],
      y: [1, 2, 3, 8, 9, 10, 15, 16, 17, 22, 23, 24],
      description: "2D points for clustering demonstration"
    },
    decisionTree: {
      features: [
        { name: "Age", values: [25, 35, 45, 55, 65, 75] },
        { name: "Income", values: ["Low", "Medium", "High"] },
        { name: "Education", values: ["High School", "Bachelor", "Master", "PhD"] }
      ],
      target: "Loan_Approved",
      samples: [
        { age: 25, income: "Low", education: "High School", loan_approved: false },
        { age: 35, income: "Medium", education: "Bachelor", loan_approved: true },
        { age: 45, income: "High", education: "Master", loan_approved: true },
        { age: 55, income: "Medium", education: "Bachelor", loan_approved: true },
        { age: 65, income: "High", education: "PhD", loan_approved: true },
        { age: 75, income: "Low", education: "High School", loan_approved: false }
      ],
      description: "Loan approval dataset with age, income, and education features"
    }
  };

  const algorithmCategories = {
    supervised: {
      name: "Supervised Learning",
      description: "Algorithms that learn from labeled training data",
      algorithms: {
        linearRegression: {
          name: "Linear Regression",
          description: "A fundamental algorithm for predicting continuous values based on linear relationships between variables.",
          howItWorks: "Linear regression finds the best-fitting line through data points by minimizing the sum of squared differences between predicted and actual values.",
          useCases: ["House price prediction", "Sales forecasting", "Temperature prediction"],
          pros: ["Simple and interpretable", "Fast training and prediction", "Works well with linear relationships"],
          cons: ["Assumes linear relationships", "Sensitive to outliers", "May underfit complex patterns"],
          complexity: "Low",
          bestFor: "Simple regression problems with linear relationships",
          formula: "y = mx + b",
          parameters: ["m (slope)", "b (intercept)"],
          demoType: "regression",
          equations: {
            costFunction: "MSE = (1/n) Σ (yᵢ - ŷᵢ)²",
            gradientDescent: "m = m - α ∂/∂m (MSE), b = b - α ∂/∂b (MSE)"
          },
          details: {
            assumptions: "Assumes linearity, homoscedasticity, independence, and normally distributed errors",
            optimization: "Uses Ordinary Least Squares (OLS) or Gradient Descent for parameter estimation",
            interpretation: "Slope (m) shows rate of change, intercept (b) shows baseline value",
            limitations: "Performs poorly on non-linear relationships"
          }
        },
        logisticRegression: {
          name: "Logistic Regression",
          description: "A classification algorithm that predicts binary outcomes using a logistic function.",
          howItWorks: "Logistic regression uses a sigmoid function to transform linear combinations of features into probabilities between 0 and 1.",
          useCases: ["Spam detection", "Medical diagnosis", "Credit card fraud detection"],
          pros: ["Interpretable results", "Fast and efficient", "Provides probability scores"],
          cons: ["Assumes linear decision boundary", "May underperform on complex patterns", "Requires feature scaling"],
          complexity: "Low",
          bestFor: "Binary classification problems with linear decision boundaries",
          formula: "P(y=1) = 1 / (1 + e^(-z)) where z = wx + b",
          parameters: ["w (weights)", "b (bias)"],
          demoType: "classification",
          equations: {
            sigmoid: "σ(z) = 1 / (1 + e^(-z))",
            costFunction: "Log Loss = -(1/n) Σ [y log(ŷ) + (1-y) log(1-ŷ)]",
            gradientDescent: "w = w - α ∂/∂w (Log Loss)"
          },
          details: {
            decisionBoundary: "Typically at 0.5 probability threshold",
            regularization: "Uses L1 (Lasso) or L2 (Ridge) to prevent overfitting",
            extensions: "Can be extended to multinomial classification",
            limitations: "Not effective for non-linear relationships without feature engineering"
          }
        },
        decisionTree: {
          name: "Decision Tree",
          description: "A tree-like model that makes decisions based on feature values at each node.",
          howItWorks: "Decision trees split data recursively based on feature values, creating a tree structure where each leaf represents a prediction. The algorithm uses information gain or Gini impurity to determine the best split at each node.",
          useCases: ["Customer segmentation", "Medical diagnosis", "Credit risk assessment", "Fraud detection", "Marketing campaigns"],
          pros: ["Easy to understand and interpret", "Handles both numerical and categorical data", "No feature scaling required", "Can capture non-linear relationships", "Provides feature importance"],
          cons: ["Prone to overfitting", "Unstable with small data changes", "May create complex trees", "Can be biased towards features with many values", "Limited to axis-parallel splits"],
          complexity: "Medium",
          bestFor: "Classification and regression problems requiring interpretability",
          formula: "Information Gain = Entropy(parent) - Σ(weighted entropy of children)",
          parameters: ["Split threshold", "Feature selection", "Tree depth", "Minimum samples per leaf", "Maximum features"],
          demoType: "tree",
          equations: {
            entropy: "Entropy(S) = -Σ(pᵢ × log₂(pᵢ))",
            gini: "Gini(S) = 1 - Σ(pᵢ²)",
            informationGain: "IG(S,A) = Entropy(S) - Σ(|Sᵥ|/|S| × Entropy(Sᵥ))",
            splitCriterion: "Best split = argmax(Information Gain) or argmin(Gini Impurity)"
          },
          details: {
            splitting: "Nodes are split based on feature values that maximize information gain or minimize Gini impurity",
            pruning: "Pruning removes unnecessary branches to prevent overfitting",
            depth: "Tree depth controls model complexity - deeper trees can capture more patterns but risk overfitting",
            features: "Feature importance is calculated based on how much each feature reduces impurity across all splits"
          }
        }
      }
    },
    unsupervised: {
      name: "Unsupervised Learning",
      description: "Algorithms that find patterns in unlabeled data",
      algorithms: {
        kmeans: {
          name: "K-Means Clustering",
          description: "A clustering algorithm that groups similar data points into K clusters.",
          howItWorks: "K-means iteratively assigns data points to the nearest cluster center and updates cluster centers based on the mean of assigned points.",
          useCases: ["Customer segmentation", "Image compression", "Document clustering"],
          pros: ["Simple and fast", "Scales well to large datasets", "Guaranteed to converge"],
          cons: ["Requires specifying number of clusters", "Sensitive to initial conditions", "Assumes spherical clusters"],
          complexity: "Low",
          bestFor: "Simple clustering problems with well-separated, spherical clusters",
          formula: "Distance = √((x₁-x₂)² + (y₁-y₂)²)",
          parameters: ["K (number of clusters)", "Initial centroids"],
          demoType: "clustering",
          equations: {
            objective: "J = Σ Σ ||xᵢ - μⱼ||² (sum of squared distances to centroids)",
            centroidUpdate: "μⱼ = (1/|Cⱼ|) Σ xᵢ ∈ Cⱼ"
          },
          details: {
            initialization: "Commonly uses k-means++ for better centroid seeding",
            convergence: "Stops when centroids no longer change significantly",
            distanceMetric: "Typically Euclidean, but other metrics can be used",
            limitations: "Struggles with non-spherical or overlapping clusters"
          }
        }
      }
    },
    neural: {
      name: "Neural Networks",
      description: "Deep learning algorithms inspired by biological neural networks",
      algorithms: {
        mlp: {
          name: "Multi-Layer Perceptron (MLP)",
          description: "A feedforward neural network with multiple layers of neurons.",
          howItWorks: "MLP processes input through multiple layers of neurons, each applying weights, biases, and activation functions to transform the data.",
          useCases: ["Pattern recognition", "Function approximation", "Classification"],
          pros: ["Can learn complex patterns", "Universal function approximator", "Handles non-linear relationships"],
          cons: ["Requires large amounts of data", "Prone to overfitting", "Black box nature"],
          complexity: "High",
          bestFor: "Complex problems with sufficient training data",
          formula: "Output = f(Σ(wᵢxᵢ + b))",
          parameters: ["Weights", "Biases", "Activation function"],
          demoType: "neural",
          equations: {
            forwardPass: "a = f(Wx + b)",
            loss: "L = (1/n) Σ (yᵢ - ŷᵢ)² (regression) or Cross-Entropy (classification)",
            backpropagation: "∂L/∂w = ∂L/∂a × ∂a/∂z × ∂z/∂w"
          },
          details: {
            architecture: "Consists of input layer, hidden layers, and output layer",
            activation: "Common functions: ReLU, Sigmoid, Tanh, Softmax",
            training: "Uses backpropagation with optimizers like SGD or Adam",
            challenges: "Prone to vanishing/exploding gradients, requires regularization"
          }
        }
      }
    }
  };
  

  // Reset selected algorithm when category changes
  useEffect(() => {
    setSelectedAlgorithm(null);
    setShowDemo(false);
    setShowQuiz(false);
    setCalculations({});
    setUserInputs({});
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedAlgorithm) {
      const algorithm = algorithmCategories[getCurrentCategory()]?.algorithms[selectedAlgorithm];
      if (algorithm?.demoType && sampleDatasets[selectedAlgorithm]) {
        setDemoData(sampleDatasets[selectedAlgorithm]);
        // Reset calculations first, then initialize new ones
        setCalculations({});
        setTimeout(() => {
          initializeCalculations(selectedAlgorithm, sampleDatasets[selectedAlgorithm]);
        }, 100);
      }
    }
  }, [selectedAlgorithm, selectedCategory]);

  const initializeCalculations = (algorithmKey, data) => {
    switch (algorithmKey) {
      case 'linearRegression':
        const { slope, intercept } = calculateLinearRegression(data.x, data.y);
        setCalculations({ slope, intercept, predictions: [] });
        break;
      case 'logisticRegression':
        const { weights, bias } = calculateLogisticRegression(data.x, data.y);
        setCalculations({ weights, bias, probabilities: [] });
        break;
      case 'kmeans':
        const clusters = performKMeans(data.x, data.y, 3);
        setCalculations({ clusters, centroids: clusters.centroids });
        break;
      default:
        setCalculations({});
    }
  };

  const calculateLinearRegression = (x, y) => {
    const n = x.length;
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((a, b, i) => a + b * y[i], 0);
    const sumXX = x.reduce((a, b) => a + b * b, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    return { slope, intercept };
  };

  const calculateLogisticRegression = (x, y) => {
    // Simplified logistic regression calculation
    const weights = [0.5, 0.3];
    const bias = -1.2;
    return { weights, bias };
  };

  const performKMeans = (x, y, k) => {
    // Simplified k-means implementation
    const centroids = [
      { x: 2, y: 2 },
      { x: 9, y: 9 },
      { x: 23, y: 23 }
    ];
    
    const clusters = x.map((xi, i) => {
      const distances = centroids.map(c => Math.sqrt((xi - c.x) ** 2 + (y[i] - c.y) ** 2));
      return distances.indexOf(Math.min(...distances));
    });
    
    return { clusters, centroids };
  };

  const handleDataChange = (index, field, value) => {
    const newData = { ...demoData };
    if (field === 'x') {
      newData.x[index] = parseFloat(value);
    } else {
      newData.y[index] = parseFloat(value);
    }
    setDemoData(newData);
    initializeCalculations(selectedAlgorithm, newData);
  };

  const addDataPoint = () => {
    const newData = { ...demoData };
    newData.x.push(newData.x.length + 1);
    newData.y.push(Math.random() * 20);
    setDemoData(newData);
    initializeCalculations(selectedAlgorithm, newData);
  };

  const removeDataPoint = (index) => {
    const newData = { ...demoData };
    newData.x.splice(index, 1);
    newData.y.splice(index, 1);
    setDemoData(newData);
    initializeCalculations(selectedAlgorithm, newData);
  };

  const renderDemo = () => {
    if (!selectedAlgorithm || !demoData.x || !Array.isArray(demoData.x) || demoData.x.length === 0) {
      return (
        <div className="demo-container">
          <h4>Demo</h4>
          <p>Loading demo data...</p>
        </div>
      );
    }

    const algorithm = algorithmCategories[selectedCategory].algorithms[selectedAlgorithm];
    
    switch (algorithm.demoType) {
      case 'regression':
        return renderRegressionDemo();
      case 'classification':
        return renderClassificationDemo();
      case 'clustering':
        return renderClusteringDemo();
      case 'tree':
        return renderDecisionTreeDemo();
      default:
        return (
          <div className="demo-container">
            <h4>Demo</h4>
            <p>No demo available for this algorithm type.</p>
          </div>
        );
    }
  };

  const renderRegressionDemo = () => {
    const { slope, intercept } = calculations;
    
    // Safety check - if calculations aren't ready, show loading
    if (!slope || !intercept) {
      return (
        <div className="demo-container">
          <h4>Linear Regression Demo</h4>
          <p>Loading demo...</p>
        </div>
      );
    }
    
    const predictions = demoData.x.map(x => slope * x + intercept);
    
    return (
      <div className="demo-container">
        <h4>Linear Regression Demo</h4>
        <div className="demo-content">
          <div className="data-controls">
            <h5>Data Points</h5>
            <button className="btn btn-secondary" onClick={addDataPoint}>
              Add Data Point
            </button>
            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>X (Input)</th>
                    <th>Y (Actual)</th>
                    <th>Y (Predicted)</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {demoData.x.map((x, i) => (
                    <tr key={i}>
                      <td>
                        <input
                          type="number"
                          value={x}
                          onChange={(e) => handleDataChange(i, 'x', e.target.value)}
                          step="0.1"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={demoData.y[i]}
                          onChange={(e) => handleDataChange(i, 'y', e.target.value)}
                          step="0.1"
                        />
                      </td>
                      <td>{predictions[i]?.toFixed(2)}</td>
                      <td>
                        <button 
                          className="btn-remove"
                          onClick={() => removeDataPoint(i)}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="calculations">
            <h5>Calculations</h5>
            <div className="calc-item">
              <strong>Slope (m):</strong> {slope?.toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Intercept (b):</strong> {intercept?.toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Equation:</strong> y = {slope?.toFixed(2)}x + {intercept?.toFixed(2)}
            </div>
            <div className="calc-item">
              <strong>R² Score:</strong> {calculateRSquared(demoData.y, predictions).toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Correlation:</strong> {calculateCorrelation(demoData.x, demoData.y).toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Mean X:</strong> {(demoData.x.reduce((a, b) => a + b, 0) / demoData.x.length).toFixed(2)}
            </div>
            <div className="calc-item">
              <strong>Mean Y:</strong> {(demoData.y.reduce((a, b) => a + b, 0) / demoData.y.length).toFixed(2)}
            </div>
          </div>
          
          <div className="visualization">
            <h5>Data Visualization</h5>
            <div className="chart-container">
              <svg width="400" height="300" className="chart">
                {/* Chart background */}
                <rect width="400" height="300" fill="#f8f9fa" stroke="#ddd"/>
                
                {/* Data points */}
                {demoData.x.map((x, i) => {
                  const svgX = 50 + (x - Math.min(...demoData.x)) / (Math.max(...demoData.x) - Math.min(...demoData.x)) * 300;
                  const svgY = 250 - (demoData.y[i] - Math.min(...demoData.y)) / (Math.max(...demoData.y) - Math.min(...demoData.y)) * 200;
                  return (
                    <circle
                      key={i}
                      cx={svgX}
                      cy={svgY}
                      r="4"
                      fill="#667eea"
                      stroke="#333"
                    />
                  );
                })}
                
                {/* Regression line */}
                {slope && intercept && (
                  <line
                    x1="50"
                    y1={250 - (slope * Math.min(...demoData.x) + intercept - Math.min(...demoData.y)) / (Math.max(...demoData.y) - Math.min(...demoData.y)) * 200}
                    x2="350"
                    y2={250 - (slope * Math.max(...demoData.x) + intercept - Math.min(...demoData.y)) / (Math.max(...demoData.y) - Math.min(...demoData.y)) * 200}
                    stroke="#e74c3c"
                    strokeWidth="2"
                  />
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderClassificationDemo = () => {
    const { weights, bias } = calculations;
    
    // Safety check - if calculations aren't ready, show loading
    if (!weights || !bias || !Array.isArray(weights)) {
      return (
        <div className="demo-container">
          <h4>Logistic Regression Demo</h4>
          <p>Loading demo...</p>
        </div>
      );
    }
    
    return (
      <div className="demo-container">
        <h4>Logistic Regression Demo</h4>
        <div className="demo-content">
          <div className="data-controls">
            <h5>Training Data</h5>
            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>Study Hours (X)</th>
                    <th>Pass/Fail (Y)</th>
                    <th>Probability</th>
                  </tr>
                </thead>
                <tbody>
                  {demoData.x.map((x, i) => {
                    const z = weights[0] * x + bias;
                    const probability = 1 / (1 + Math.exp(-z));
                    return (
                      <tr key={i}>
                        <td>
                          <input
                            type="number"
                            value={x}
                            onChange={(e) => handleDataChange(i, 'x', e.target.value)}
                            step="0.1"
                          />
                        </td>
                        <td>
                          <select
                            value={demoData.y[i]}
                            onChange={(e) => handleDataChange(i, 'y', parseInt(e.target.value))}
                          >
                            <option value={0}>Fail (0)</option>
                            <option value={1}>Pass (1)</option>
                          </select>
                        </td>
                        <td>{probability.toFixed(3)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="calculations">
            <h5>Model Parameters</h5>
            <div className="calc-item">
              <strong>Weight 1:</strong> {weights[0]?.toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Bias:</strong> {bias?.toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Decision Boundary:</strong> x = {(-bias / weights[0])?.toFixed(2)} hours
            </div>
          </div>
          
          <div className="visualization">
            <h5>Decision Boundary</h5>
            <div className="chart-container">
              <svg width="400" height="300" className="chart">
                <rect width="400" height="300" fill="#f8f9fa" stroke="#ddd"/>
                
                {/* Data points */}
                {demoData.x.map((x, i) => {
                  const svgX = 50 + (x / 8) * 300;
                  const svgY = 250 - demoData.y[i] * 200;
                  return (
                    <circle
                      key={i}
                      cx={svgX}
                      cy={svgY}
                      r="6"
                      fill={demoData.y[i] === 1 ? "#28a745" : "#dc3545"}
                      stroke="#333"
                    />
                  );
                })}
                
                {/* Decision boundary */}
                {weights[0] && bias && (
                  <line
                    x1="50"
                    y1="250"
                    x2="350"
                    y2="50"
                    stroke="#ffc107"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderClusteringDemo = () => {
    const { clusters, centroids } = calculations;
    
    // Safety check - if calculations aren't ready, show loading
    if (!clusters || !centroids || !Array.isArray(clusters)) {
      return (
        <div className="demo-container">
          <h4>K-Means Clustering Demo</h4>
          <p>Loading demo...</p>
        </div>
      );
    }
    
    return (
      <div className="demo-container">
        <h4>K-Means Clustering Demo</h4>
        <div className="demo-content">
          <div className="data-controls">
            <h5>Data Points</h5>
            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>X</th>
                    <th>Y</th>
                    <th>Cluster</th>
                  </tr>
                </thead>
                <tbody>
                  {demoData.x.map((x, i) => (
                    <tr key={i}>
                      <td>
                        <input
                          type="number"
                          value={x}
                          onChange={(e) => handleDataChange(i, 'x', e.target.value)}
                          step="0.1"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={demoData.y[i]}
                          onChange={(e) => handleDataChange(i, 'y', e.target.value)}
                          step="0.1"
                        />
                      </td>
                      <td>
                        <span className={`cluster-${clusters[i]}`}>
                          Cluster {clusters[i] + 1}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="calculations">
            <h5>Cluster Centers</h5>
            {centroids?.map((centroid, i) => (
              <div key={i} className="calc-item">
                <strong>Cluster {i + 1}:</strong> ({centroid.x.toFixed(2)}, {centroid.y.toFixed(2)})
              </div>
            ))}
          </div>
          
          <div className="visualization">
            <h5>Clustering Visualization</h5>
            <div className="chart-container">
              <svg width="400" height="300" className="chart">
                <rect width="400" height="300" fill="#f8f9fa" stroke="#ddd"/>
                
                {/* Data points */}
                {demoData.x.map((x, i) => {
                  const svgX = 50 + (x / 25) * 300;
                  const svgY = 250 - (demoData.y[i] / 25) * 200;
                  const colors = ['#667eea', '#667eea', '#ffc107'];
                  return (
                    <circle
                      key={i}
                      cx={svgX}
                      cy={svgY}
                      r="4"
                      fill={colors[clusters[i]]}
                      stroke="#333"
                    />
                  );
                })}
                
                {/* Centroids */}
                {centroids?.map((centroid, i) => {
                  const svgX = 50 + (centroid.x / 25) * 300;
                  const svgY = 250 - (centroid.y / 25) * 200;
                  const colors = ['#667eea', '#28a745', '#ffc107'];
                  return (
                    <circle
                      key={i}
                      cx={svgX}
                      cy={svgY}
                      r="8"
                      fill={colors[i]}
                      stroke="#333"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderDecisionTreeDemo = () => {
    if (!demoData.samples || !Array.isArray(demoData.samples)) {
      return (
        <div className="demo-container">
          <h4>Decision Tree Demo</h4>
          <p>Loading demo...</p>
        </div>
      );
    }

    const calculateEntropy = (samples) => {
      const total = samples.length;
      const approved = samples.filter(s => s.loan_approved).length;
      const notApproved = total - approved;
      
      if (approved === 0 || notApproved === 0) return 0;
      
      const pApproved = approved / total;
      const pNotApproved = notApproved / total;
      
      return -(pApproved * Math.log2(pApproved) + pNotApproved * Math.log2(pNotApproved));
    };

    const calculateInformationGain = (samples, feature, value) => {
      const parentEntropy = calculateEntropy(samples);
      
      const leftSplit = samples.filter(s => s[feature] <= value);
      const rightSplit = samples.filter(s => s[feature] > value);
      
      const leftEntropy = calculateEntropy(leftSplit);
      const rightEntropy = calculateEntropy(rightSplit);
      
      const leftWeight = leftSplit.length / samples.length;
      const rightWeight = rightSplit.length / samples.length;
      
      return parentEntropy - (leftWeight * leftEntropy + rightWeight * rightEntropy);
    };

    const findBestSplit = () => {
      let bestFeature = null;
      let bestValue = null;
      let bestGain = -1;

      // Check age splits
      const ages = [...new Set(demoData.samples.map(s => s.age))].sort((a, b) => a - b);
      for (let i = 0; i < ages.length - 1; i++) {
        const splitValue = (ages[i] + ages[i + 1]) / 2;
        const gain = calculateInformationGain(demoData.samples, 'age', splitValue);
        if (gain > bestGain) {
          bestGain = gain;
          bestFeature = 'age';
          bestValue = splitValue;
        }
      }

      return { feature: bestFeature, value: bestValue, gain: bestGain };
    };

    const bestSplit = findBestSplit();
    const rootEntropy = calculateEntropy(demoData.samples);
    const leftSplit = demoData.samples.filter(s => s.age <= bestSplit.value);
    const rightSplit = demoData.samples.filter(s => s.age > bestSplit.value);

    return (
      <div className="demo-container">
        <h4>Decision Tree Demo - Loan Approval</h4>
        <div className="demo-content">
          <div className="data-controls">
            <h5>Training Data</h5>
            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>Age</th>
                    <th>Income</th>
                    <th>Education</th>
                    <th>Loan Approved</th>
                  </tr>
                </thead>
                <tbody>
                  {demoData.samples.map((sample, i) => (
                    <tr key={i}>
                      <td>{sample.age}</td>
                      <td>{sample.income}</td>
                      <td>{sample.education}</td>
                      <td>
                        <span className={sample.loan_approved ? 'approved' : 'rejected'}>
                          {sample.loan_approved ? 'Yes' : 'No'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="calculations">
            <h5>Tree Construction</h5>
            <div className="calc-item">
              <strong>Root Entropy:</strong> {rootEntropy.toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Best Split:</strong> {bestSplit.feature} ≤ {bestSplit.value}
            </div>
            <div className="calc-item">
              <strong>Information Gain:</strong> {bestSplit.gain.toFixed(4)}
            </div>
            <div className="calc-item">
              <strong>Left Split Size:</strong> {leftSplit.length} samples
            </div>
            <div className="calc-item">
              <strong>Right Split Size:</strong> {rightSplit.length} samples
            </div>
          </div>
          
          <div className="visualization">
            <h5>Decision Tree Structure</h5>
            <div className="tree-container">
              <div className="tree-node root">
                <div className="node-content">
                  <strong>Age ≤ {bestSplit.value}?</strong>
                  <div className="entropy">Entropy: {rootEntropy.toFixed(3)}</div>
                </div>
                <div className="tree-branches">
                  <div className="tree-branch left">
                    <div className="branch-label">Yes</div>
                    <div className="tree-node leaf">
                      <div className="node-content">
                        <strong>Loan Approved</strong>
                        <div className="samples">Samples: {leftSplit.length}</div>
                        <div className="prediction">
                          {leftSplit.filter(s => s.loan_approved).length > leftSplit.filter(s => !s.loan_approved).length ? 'Yes' : 'No'}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tree-branch right">
                    <div className="branch-label">No</div>
                    <div className="tree-node leaf">
                      <div className="node-content">
                        <strong>Loan Approved</strong>
                        <div className="samples">Samples: {rightSplit.length}</div>
                        <div className="prediction">
                          {rightSplit.filter(s => s.loan_approved).length > rightSplit.filter(s => !s.loan_approved).length ? 'Yes' : 'No'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const calculateRSquared = (actual, predicted) => {
    const mean = actual.reduce((a, b) => a + b, 0) / actual.length;
    const ssRes = actual.reduce((a, b, i) => a + Math.pow(b - predicted[i], 2), 0);
    const ssTot = actual.reduce((a, b) => a + Math.pow(b - mean, 2), 0);
    return 1 - (ssRes / ssTot);
  };

  const calculateCorrelation = (x, y) => {
    const n = x.length;
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((a, b, i) => a + b * y[i], 0);
    const sumXX = x.reduce((a, b) => a + b * b, 0);
    const sumYY = y.reduce((a, b) => a + b * b, 0);
    
    const numerator = n * sumXY - sumX * sumY;
    const denominator = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY));
    
    return denominator !== 0 ? numerator / denominator : 0;
  };

  // Helper function to get current category safely
  const getCurrentCategory = () => {
    return algorithmCategories[selectedCategory] ? selectedCategory : Object.keys(algorithmCategories)[0];
  };

  const handleAlgorithmSelect = (algorithmKey) => {
    // Safety check - ensure the algorithm exists in the current category
    if (algorithmCategories[getCurrentCategory()]?.algorithms[algorithmKey]) {
      setSelectedAlgorithm(algorithmKey);
      setShowDemo(true);
      setShowQuiz(false); // Reset quiz when switching algorithms
      setCalculations({}); // Reset calculations
      setUserInputs({}); // Reset user inputs
    }
  };

  return (
    <div className="algorithms">
      <div className="container">
        <h1 className="page-title">Popular Machine Learning Algorithms</h1>
        <p className="page-subtitle">
          Explore the most widely used algorithms in machine learning and understand when to use each one
        </p>

        <div className="algorithms-layout">
          <div className="categories-sidebar">
            <h3>Categories</h3>
            {Object.entries(algorithmCategories).map(([key, category]) => (
              <div key={key} className="category-section">
                <button
                  className={`category-btn ${selectedCategory === key ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(key)}
                >
                  {category.name}
                </button>
                <p className="category-description">{category.description}</p>
              </div>
            ))}
          </div>

          <div className="algorithms-content">
            <div className="algorithms-list">
              <h3>{algorithmCategories[getCurrentCategory()]?.name || 'Algorithms'} Algorithms</h3>
              <div className="algorithms-grid">
                {Object.entries(algorithmCategories[getCurrentCategory()]?.algorithms || {}).map(([key, algorithm]) => (
                  <div 
                    key={key} 
                    className={`algorithm-card ${selectedAlgorithm === key ? 'selected' : ''}`}
                    onClick={() => handleAlgorithmSelect(key)}
                  >
                    <h4>{algorithm.name}</h4>
                    <p>{algorithm.description}</p>
                    <div className="algorithm-meta">
                      <span className="complexity">Complexity: {algorithm.complexity}</span>
                      <span className="best-for">Best for: {algorithm.bestFor}</span>
                    </div>
                    {algorithm.formula && (
                      <div className="algorithm-formula">
                        <strong>Formula:</strong> {algorithm.formula}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {selectedAlgorithm && algorithmCategories[getCurrentCategory()]?.algorithms[selectedAlgorithm] && (
              <div className="algorithm-detail">
                <h3>{algorithmCategories[getCurrentCategory()].algorithms[selectedAlgorithm].name}</h3>
                <div className="detail-sections">
                  <div className="detail-section">
                    <h4>How It Works</h4>
                    <p>{algorithmCategories[getCurrentCategory()].algorithms[selectedAlgorithm].howItWorks}</p>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Use Cases</h4>
                    <ul>
                      {algorithmCategories[getCurrentCategory()].algorithms[selectedAlgorithm].useCases.map((useCase, index) => (
                        <li key={index}>{useCase}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-section">
                    <h4>Pros</h4>
                    <ul>
                      {algorithmCategories[getCurrentCategory()].algorithms[selectedAlgorithm].pros.map((pro, index) => (
                        <li key={index}>{pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-section">
                    <h4>Cons</h4>
                    <ul>
                      {algorithmCategories[getCurrentCategory()].algorithms[selectedAlgorithm].cons.map((con, index) => (
                        <li key={index}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Algorithm Details Section */}
                {algorithmCategories[getCurrentCategory()]?.algorithms[selectedAlgorithm]?.equations && (
                  <div className="algorithm-details-section">
                    <h4>Mathematical Details</h4>
                    <div className="details-grid">
                      <div className="equations-section">
                        <h5>Key Equations</h5>
                        {Object.entries(algorithmCategories[getCurrentCategory()].algorithms[selectedAlgorithm].equations).map(([key, equation]) => (
                          <div key={key} className="equation-item">
                            <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong>
                            <div className="equation">{equation}</div>
                          </div>
                        ))}
                      </div>
                      
                      {algorithmCategories[getCurrentCategory()]?.algorithms[selectedAlgorithm]?.details && (
                        <div className="concepts-section">
                          <h5>Key Concepts</h5>
                          {Object.entries(algorithmCategories[getCurrentCategory()].algorithms[selectedAlgorithm].details).map(([key, concept]) => (
                            <div key={key} className="concept-item">
                              <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong>
                              <p>{concept}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Interactive Sections Toggle */}
                <div className="interactive-toggles">
                  <button 
                    className={`toggle-btn ${showDemo ? 'active' : ''}`}
                    onClick={() => setShowDemo(!showDemo)}
                  >
                    {showDemo ? '🔽' : '🔼'} Interactive Demo
                  </button>
                  <button 
                    className={`toggle-btn ${showQuiz ? 'active' : ''}`}
                    onClick={() => setShowQuiz(!showQuiz)}
                  >
                    {showQuiz ? '🔽' : '🔼'} Take Quiz
                  </button>
                </div>

                {showDemo && renderDemo()}
                
                {/* Quiz Section */}
                {showQuiz && <QuizSection algorithmName={selectedAlgorithm} />}
              </div>
            )}
          </div>
        </div>

        <div className="algorithms-navigation">
          <button 
            className="btn btn-secondary"
            onClick={() => {
              setSelectedAlgorithm(null);
              setShowDemo(false);
            }}
          >
            Clear Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default Algorithms;
