import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedRecipe, setSelectedRecipe] = useState('recipe-1')
  const [servings, setServings] = useState(2)
  const [checkedIngredients, setCheckedIngredients] = useState({})
  
  // Timer states
  const [timeLeft, setTimeLeft] = useState(0)
  const [timerActive, setTimerActive] = useState(false)

  // Dynamic Recipes Database
  const recipes = {
    'recipe-1': {
      title: 'Mediterranean Salmon Salad',
      description: 'Fresh grilled salmon over dynamic dark greens, olives, and feta dressing.',
      prepTime: 15,
      caloriesBase: 380,
      nutrients: { protein: 32, carbs: 12, fat: 22 },
      ingredients: [
        { name: 'Fresh Salmon Fillet', quantity: 150, unit: 'g' },
        { name: 'Mixed Leafy Greens', quantity: 100, unit: 'g' },
        { name: 'Kalamata Olives', quantity: 6, unit: 'pcs' },
        { name: 'Feta Cheese Crumbles', quantity: 30, unit: 'g' },
        { name: 'Extra Virgin Olive Oil', quantity: 1, unit: 'tbsp' }
      ]
    },
    'recipe-2': {
      title: 'Zesty Quinoa Power Bowl',
      description: 'Wholesome quinoa bowl packed with rich plant protein, avocado, and lime vinaigrette.',
      prepTime: 20,
      caloriesBase: 420,
      nutrients: { protein: 14, carbs: 55, fat: 16 },
      ingredients: [
        { name: 'Organic Quinoa', quantity: 80, unit: 'g' },
        { name: 'Black Beans (Rinsed)', quantity: 60, unit: 'g' },
        { name: 'Ripe Avocado', quantity: 0.5, unit: 'pc' },
        { name: 'Cherry Tomatoes', quantity: 8, unit: 'pcs' },
        { name: 'Lime Juice Dressing', quantity: 2, unit: 'tbsp' }
      ]
    },
    'recipe-3': {
      title: 'Gourmet Almond Butter Toast',
      description: 'Toasted sourdough loaded with artisan almond butter, sliced bananas, and organic chia seeds.',
      prepTime: 5,
      caloriesBase: 290,
      nutrients: { protein: 9, carbs: 38, fat: 12 },
      ingredients: [
        { name: 'Artisan Sourdough Slice', quantity: 1, unit: 'pc' },
        { name: 'Raw Almond Butter', quantity: 2, unit: 'tbsp' },
        { name: 'Banana (Sliced)', quantity: 0.5, unit: 'pc' },
        { name: 'Chia Seeds', quantity: 1, unit: 'tsp' },
        { name: 'Organic Honey drizzle', quantity: 1, unit: 'tsp' }
      ]
    }
  }

  // Active Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Recipe Timer Logic
  useEffect(() => {
    let interval = null
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setTimerActive(false)
    }
    return () => clearInterval(interval)
  }, [timerActive, timeLeft])

  // Reset checked ingredients when selected recipe changes
  useEffect(() => {
    setCheckedIngredients({})
    setTimerActive(false)
    setTimeLeft(recipes[selectedRecipe].prepTime * 60)
  }, [selectedRecipe])

  const toggleIngredient = (idx) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }))
  }

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStartTimer = () => setTimerActive(true)
  const handlePauseTimer = () => setTimerActive(false)
  const handleResetTimer = () => {
    setTimerActive(false)
    setTimeLeft(recipes[selectedRecipe].prepTime * 60)
  }

  const activeRecipe = recipes[selectedRecipe]

  return (
    <div className="gourmet-container">
      {/* Header */}
      <header className="gourmet-header">
        <div className="brand">
          <div className="brand-logo">G</div>
          <div>
            <h1>GourmetLab</h1>
            <p className="subtitle">Besboke Recipe Architect</p>
          </div>
        </div>
        <div className="clock-widget">
          <div className="clock-time">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <div className="clock-date">
            {currentTime.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="gourmet-grid">
        
        {/* Left Side: Recipe Selector & nutrition analysis */}
        <div className="left-column">
          <section className="glass-card recipes-selector-card">
            <h3>Crafting Menu</h3>
            <div className="recipe-cards-list">
              {Object.keys(recipes).map(id => {
                const rec = recipes[id]
                const isSelected = selectedRecipe === id
                return (
                  <div 
                    key={id} 
                    className={`recipe-menu-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedRecipe(id)}
                  >
                    <h4>{rec.title}</h4>
                    <p className="recipe-meta-desc">{rec.prepTime} min cook time &bull; {rec.caloriesBase} kcal</p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Calorie and nutrition visualizer */}
          <section className="glass-card nutrition-card">
            <h3>Nutrient Breakdown</h3>
            <p className="nutri-desc">Values dynamically scale based on serving size ({servings} servings).</p>
            
            <div className="nutrition-totals">
              <div className="nutrient-circle">
                <span className="kcal-number">{activeRecipe.caloriesBase * servings}</span>
                <span className="kcal-label">Calories</span>
              </div>

              <div className="nutrients-bars">
                <div className="nutri-bar-item">
                  <div className="nutri-meta">
                    <span>Protein</span>
                    <strong>{activeRecipe.nutrients.protein * servings}g</strong>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill protein" style={{ width: `${Math.min(100, (activeRecipe.nutrients.protein * servings / 80) * 100)}%` }} />
                  </div>
                </div>

                <div className="nutri-bar-item">
                  <div className="nutri-meta">
                    <span>Carbs</span>
                    <strong>{activeRecipe.nutrients.carbs * servings}g</strong>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill carbs" style={{ width: `${Math.min(100, (activeRecipe.nutrients.carbs * servings / 150) * 100)}%` }} />
                  </div>
                </div>

                <div className="nutri-bar-item">
                  <div className="nutri-meta">
                    <span>Healthy Fats</span>
                    <strong>{activeRecipe.nutrients.fat * servings}g</strong>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill fat" style={{ width: `${Math.min(100, (activeRecipe.nutrients.fat * servings / 60) * 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Side: Scaling Ingredients & Prep Timer */}
        <div className="right-column">
          <section className="glass-card ingredients-card">
            <div className="ingredients-header">
              <div>
                <h3>Scaled Ingredients</h3>
                <p className="active-title">{activeRecipe.title}</p>
              </div>
              
              <div className="servings-control">
                <button className="servings-btn" onClick={() => setServings(Math.max(1, servings - 1))}>-</button>
                <span className="servings-count">{servings} serving{servings > 1 ? 's' : ''}</span>
                <button className="servings-btn" onClick={() => setServings(servings + 1)}>+</button>
              </div>
            </div>

            <div className="ingredients-list">
              {activeRecipe.ingredients.map((ing, idx) => {
                const isChecked = !!checkedIngredients[idx]
                return (
                  <div 
                    key={idx} 
                    className={`ingredient-row ${isChecked ? 'checked' : ''}`}
                    onClick={() => toggleIngredient(idx)}
                  >
                    <div className="checkbox">
                      {isChecked && <div className="checked-indicator" />}
                    </div>
                    <span className="ingredient-name">{ing.name}</span>
                    <span className="ingredient-qty">{(ing.quantity * servings).toFixed(ing.quantity % 1 === 0 ? 0 : 1)} {ing.unit}</span>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Prep Timer Card */}
          <section className="glass-card timer-card">
            <h3>Cooking Timer</h3>
            <div className="timer-display-wrapper">
              <div className="timer-ring">
                <div className="timer-time">{formatTimer(timeLeft)}</div>
                <div className="timer-subtext">Estimated Cooking Duration</div>
              </div>
            </div>

            <div className="timer-controls">
              {!timerActive ? (
                <button className="timer-btn start" onClick={handleStartTimer}>Start Timer</button>
              ) : (
                <button className="timer-btn pause" onClick={handlePauseTimer}>Pause</button>
              )}
              <button className="timer-btn reset" onClick={handleResetTimer}>Reset</button>
            </div>
          </section>
        </div>

      </main>
    </div>
  )
}

export default App
