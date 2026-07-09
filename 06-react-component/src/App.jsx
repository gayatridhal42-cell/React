import React from 'react';
import "./App.css";
import Card from './components/Card.jsx';
import users from './pages/data.js';

const App = () => {
  function handleClick(){
    alert ("you have gained 1 follower")
  }
  return (
    <>
    <h2>react component</h2>
    <div className='container'>
      users.map((user)=>{
        <Card key={users.id} name={users.name} DOB={users.DOB} src={users.src}/>
      })
      {/* <Card name="kajal" DOB={89} onclick={handleClick} src="https://media.licdn.com/dms/image/v2/D5603AQFogKvFFk0YuA/profile-displayphoto-scale_400_400/B56Z5DfaUYHYAg-/0/1779248769426?e=1781136000&v=beta&t=8K6w3R7umF5E5a30g4vR86ktKsnp7TkfUltmNgJwjCA" />
      <Card name="ensha" dob={28} onclick={handleClick} src="https://media.licdn.com/dms/image/v2/D5603AQE6yOEH3XPPWg/profile-displayphoto-scale_400_400/B56Z406viVGsAg-/0/1779004275705?e=1781136000&v=beta&t=k2sHirDD-mIY5xhCN67sHhg2h1uXcETyyW7vuLDi9Gw"/>
      <Card/> */}
    </div>
    </>
  )
}

export default App