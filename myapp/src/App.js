import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import Taskcomponents from './components/TaskComponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome To React</h1>

      </header>
      <FirstComponent/>
      <Taskcomponents/>
    </div>
  );
}

export default App;
