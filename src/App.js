import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [calories, setCalories] = useState('');
  const [food, setFood] = useState('');
  const [calorieList, setCalorieList] = useState([]);
  const [goal, setGoal] = useState(2000);
  const [editIndex, setEditIndex] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('calorieData');
    if (savedData) {
      const { list, goal } = JSON.parse(savedData);
      setCalorieList(list);
      setGoal(goal);
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('calorieData', JSON.stringify({
      list: calorieList,
      goal: goal
    }));
  }, [calorieList, goal]);

  const addOrUpdateCalorie = () => {
    if (food && calories > 0) {
      if (editIndex !== null) {
        // Update existing item
        const updatedList = [...calorieList];
        updatedList[editIndex] = { food, calories: parseInt(calories) };
        setCalorieList(updatedList);
        setEditIndex(null);
      } else {
        // Add new item
        setCalorieList([...calorieList, { 
          food, 
          calories: parseInt(calories),
          id: Date.now()
        }]);
      }
      setFood('');
      setCalories('');
    }
  };

  const deleteCalorie = (index) => {
    const newList = calorieList.filter((_, i) => i !== index);
    setCalorieList(newList);
  };

  const editCalorie = (index) => {
    setFood(calorieList[index].food);
    setCalories(calorieList[index].calories);
    setEditIndex(index);
  };

  const clearAll = () => {
    setCalorieList([]);
    setEditIndex(null);
  };

  const totalCalories = calorieList.reduce((total, item) => total + parseInt(item.calories), 0);
  const remainingCalories = goal - totalCalories;
  const progressPercentage = Math.min((totalCalories / goal) * 100, 100);

  return (
    <div className="App">
      <div className="container">
        {/* Header */}
        <header className="header">
          <h1>🍎 Calorie Tracker</h1>
          <p>Track your daily calorie intake</p>
        </header>

        {/* Goal Setting */}
        <div className="card">
          <h2>Daily Goal</h2>
          <div className="goal-input">
            <input
              type="number"
              value={goal}
              onChange={(e) => setGoal(parseInt(e.target.value) || 0)}
              min="0"
            />
            <span>calories</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="card">
          <div className="progress-section">
            <div className="progress-header">
              <span>Progress: {totalCalories} / {goal} cal</span>
              <span className={remainingCalories >= 0 ? 'remaining-positive' : 'remaining-negative'}>
                {remainingCalories >= 0 ? `${remainingCalories} left` : `${Math.abs(remainingCalories)} over`}
              </span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <div className="card">
          <h2>{editIndex !== null ? 'Edit Food Item' : 'Add Food Item'}</h2>
          <div className="input-group">
            <input
              type="text"
              placeholder="Food name"
              value={food}
              onChange={(e) => setFood(e.target.value)}
              className="food-input"
            />
            <input
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              min="0"
              className="calorie-input"
            />
            <button 
              onClick={addOrUpdateCalorie}
              className="btn-primary"
            >
              {editIndex !== null ? 'Update' : 'Add'}
            </button>
            {editIndex !== null && (
              <button 
                onClick={() => {
                  setEditIndex(null);
                  setFood('');
                  setCalories('');
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Food List */}
        <div className="card">
          <div className="list-header">
            <h2>Food Diary</h2>
            {calorieList.length > 0 && (
              <button onClick={clearAll} className="btn-clear">
                Clear All
              </button>
            )}
          </div>
          
          {calorieList.length === 0 ? (
            <div className="empty-state">
              <span>🍽️</span>
              <p>No food items added yet</p>
              <p>Start by adding your first meal!</p>
            </div>
          ) : (
            <div className="food-list">
              {calorieList.map((item, index) => (
                <div key={item.id || index} className="food-item">
                  <div className="food-info">
                    <span className="food-name">{item.food}</span>
                    <span className="food-calories">{item.calories} cal</span>
                  </div>
                  <div className="food-actions">
                    <button 
                      onClick={() => editCalorie(index)}
                      className="btn-edit"
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => deleteCalorie(index)}
                      className="btn-delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        {calorieList.length > 0 && (
          <div className="card summary">
            <h3>Daily Summary</h3>
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-value">{calorieList.length}</span>
                <span className="stat-label">Items</span>
              </div>
              <div className="stat">
                <span className="stat-value">{totalCalories}</span>
                <span className="stat-label">Total Cal</span>
              </div>
              <div className="stat">
                <span className={`stat-value ${remainingCalories < 0 ? 'over' : ''}`}>
                  {remainingCalories}
                </span>
                <span className="stat-label">Remaining</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;