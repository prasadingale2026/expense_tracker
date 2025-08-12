// import logo from './logo.svg';
import './App.css';
import Main from './Components/Home';
import Home from './Components/Home'

function App() {
  console.log('Hello World'); // ✅ Moved outside JSX

  return (
    <div className='First-Div'>
      <Home />
      <h1>Expense Tracker</h1>
    </div>
  );
}

export default App;
