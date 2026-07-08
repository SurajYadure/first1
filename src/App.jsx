// import React,{useState} from 'react';
// const App = () => {
//   const [state, setstate] = useState(false)
//   function toggle(){
//     setstate(!state)
//   }
//   return (
//     <>
//     <input type={state ? "text" : "password"} />
//     <button onClick={toggle}>{state ? "Hide" : "Show"}</button>
//     </>
//   );
// }
// export default App;

// Example for shortCircute operator logical and

import React,{useState} from 'react';
const App = () => {
  const [state, setstate] = useState(false)
  function toggle(){
    setstate(!state)
  }
  return (
    <>
    <img src="https://www.techspecs.info/uploads/Redmi_Note_16_Pro_5_G_fa2b7e2ac8.png" height="200px"></img>
    <h2>Realme 16Pro 5G</h2>
    <p><b>Price :</b>20000-/-</p>
    <p><b>Rating :</b>⭐⭐⭐⭐⭐</p>
    <button onClick={toggle}>view</button>
    {state && <div>
      <h2>specification</h2>
      <p><b>8GB RAM 256GB ROM</b></p>
      <p><b>50MP</b></p>
      <p><b>500MP</b></p>
      <p><b>6.7inch</b></p>
    </div>
    }
    
    </>
  );
}
export default App;