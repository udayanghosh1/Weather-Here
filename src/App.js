import './App.css';
import Input from './components/Input.jsx';
import Card from './components/Card.jsx';
import Button from './components/Button.jsx';
import { useWeather } from './context/Weather.jsx';
import { useEffect } from 'react';
function App() {
  const weather=useWeather();
  console.log(weather);
  useEffect(()=>{
    weather.fetchcurrLoc();
  },[])
  const ref=()=>{
     weather.fetchcurrLoc();
     weather.setSearch("");
  }
  return (
    <div className="App">
     <Input />
      <Button onClick={weather.featchdata} value="Search"/>
     <Card/>
      <Button onClick={ref} value="Refresh"/>
    </div>
  );
}

export default App;
