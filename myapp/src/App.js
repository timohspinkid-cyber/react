import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import Taskcomponents from './components/TaskComponent';
import SecondComponent from './components/SecondComponent';
import ThirdComponent from './components/ThirdComponent';
import FourthComponent from './components/FourthComponent';
import FifthComponent from './components/FifthComponent';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';


function App() {
  return (
    <Router>
    <div className="App">
      <header className="App-header">
        <h1>Welcome To React</h1>

      </header>
      <nav>
        <Link to="/" className='navlink'> First component</Link>/
        <Link to="/second" className='navlink'>Second component</Link>/
        <Link to="/third" className='navlink'>Third component</Link>/
        <Link to="/fourth" className='navlink'>Fourth component</Link>/
        <Link to="/fifth" className='navlink'>Fifth component</Link>/
        <Link to="/task" className='navlink'>Task component</Link>/




      </nav>
      <Routes>
      {/* <FirstComponent/>
      <Taskcomponents/>
      <SecondComponent/>
      <ThirdComponent/>
      <FourthComponent/>
      <FifthComponent/> */}
      <Route path='/' element={<FirstComponent/>}/>
      <Route path='/second' element={<SecondComponent/>}/>
      <Route path='/task' element={<Taskcomponents/>}/>
      <Route path='/third' element={<ThirdComponent/>}/>
      <Route path='/fourth' element={<FourthComponent/>}/>
      <Route path='/fifth' element={<FifthComponent/>}/>




      </Routes>
    </div>
    </Router>

  );
}

export default App;
