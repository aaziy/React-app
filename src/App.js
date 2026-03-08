import logo from './logo.svg';
import './App.css';
import Greeting from './Greeting';
import Counter from './Counter';


const handleClick = (a) => {
  alert('Button clicked!');
};
function App() {
  return (
    <div>
      <h1>Welcome to React</h1>
      <Greeting name ="Aaziq"/>
      <Greeting name = "Iman"/>
      <Counter />
    
      <button onClick={()=>handleClick()} >Click me</button>
    </div>
  );
}

export default App;


