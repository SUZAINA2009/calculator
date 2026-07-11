import { useState } from 'react'
import './App.css'
import SkillList from '../My-project/SkillList';

function App() {
  const [skills, setSkills] = useState(['HTML', 'CSS', 'JavaScript']);
  const [input, setInput] = useState('');
  const [isDark, setIsDark] = useState(false);

  function addSkill() {
    if (input.trim() === '') return;
    setSkills([...skills, input.trim()]);;
    setInput('');
  }

  return(
    <div className={isDark ? 'card dark' : 'card'}>
      <div className="card-top">
        <h1>Suzaina Sharma</h1>
        <button className="toggle-btn" onClick={() => setIsDark(!isDark)}>
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
      <h3>Aspiring Developer</h3>
      <SkillList skills={skills} />
      <div className="add-row">
        <input value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Add a skill..."
        onKeyDown={e => e.key === 'Enter' && addSkill()} 
        />
        <button onClick={addSkill}>Add</button>
      </div>
      </div>
  );
}

export default App;