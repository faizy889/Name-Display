import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'  // ✅ Fixed: correct import
import { 
  setName, 
  clearName, 
  selectuserName,       // ✅ Fixed: capital U
  selectisNameSaved,    // ✅ Fixed: capital I
  selectcharacterCounter // ✅ Fixed: capital C
} from './nameSlice';

function App() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const dispatch = useDispatch()
  const savedName = useSelector(selectuserName);
  const isNameSaved = useSelector(selectisNameSaved);
  const characterCount = useSelector(selectcharacterCounter);

  const handleInput = (e) => {  // ✅ Fixed: function name consistent
    const value = e.target.value
    setInput(value)
    if (value && !/^[a-zA-Z\s]*$/.test(value)) {
      setError('Only letters and spaces allowed!');
    } else {
      setError('');
    }
  }

  const handleSave = () => {
    if (input.trim() === '') {  // ✅ Fixed: input use kiya
      setError('Please enter a name!');
      return;
    }
    
    if (!/^[a-zA-Z\s]*$/.test(input)) {  // ✅ Fixed: input use kiya
      setError('Invalid characters!');
      return;
    }

    dispatch(setName(input.trim()));  // ✅ Fixed: input use kiya
    setInput('');
    setError('');
  };

  const handleClear = () => {
    dispatch(clearName());
    setInput('');
    setError('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="name-display-container">
      <div className="content-card">
        <h1>📝 Name Display App</h1>
        
        <div className="input-section">
          <div className="input-group">
            <input
              type="text"
              className={`name-input ${error ? 'error' : ''}`}
              value={input}
              onChange={handleInput}  // ✅ Fixed: correct function name
              onKeyPress={handleKeyPress}
              placeholder="Enter your name..."
              maxLength={30}
            />
            <button 
              className="save-btn"
              onClick={handleSave}
              disabled={!input || error}  // ✅ Fixed: input use kiya
            >
              💾 Save Name
            </button>
          </div>
          
          {error && <p className="error-message">{error}</p>}
          
          <p className="char-counter">
            Characters: {input.length}/30  // ✅ Fixed: input use kiya
          </p>
        </div>

        <div className="display-section">
          <h2 className="greeting">{getGreeting()},</h2>
          
          <div className="name-display">
            {isNameSaved ? (
              <>
                <span className="hello-text">Hello</span>
                <span className="saved-name">{savedName}!</span>
                <span className="wave-emoji">👋</span>
              </>
            ) : (
              <span className="guest-text">
                👤 Guest User! Please save your name.
              </span>
            )}
          </div>

          {isNameSaved && (
            <p className="name-stats">
              Your name has {characterCount} characters
            </p>
          )}
        </div>

        {isNameSaved && (
          <div className="info-card">
            <h3>📊 Saved Information:</h3>
            <p><strong>Name:</strong> {savedName}</p>
            <p><strong>Length:</strong> {characterCount} letters</p>
            <p><strong>Uppercase:</strong> {savedName.toUpperCase()}</p>
            <p><strong>Lowercase:</strong> {savedName.toLowerCase()}</p>
            
            <button className="clear-btn" onClick={handleClear}>
              🗑️ Clear Name
            </button>
          </div>
        )}

        <div className="flow-explanation">
          <h4>🔄 Data Flow:</h4>
          <div className="flow-steps">
            <div className="step">
              <span className="step-number">1</span>
              <p>Input → Local State</p>
              <small>useState: "{input}"</small>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <span className="step-number">2</span>
              <p>Save → Dispatch</p>
              <small>setName() action</small>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <span className="step-number">3</span>
              <p>Redux → Display</p>
              <small>savedName: "{savedName}"</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App