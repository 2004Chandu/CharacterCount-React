import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
      
//     </>
//   )
// }

// export default App


class App extends React.Component{
  constructor(){
    super();
    this.state={
      text:""
    }
  }
  handleChage=(e)=>{
    this.setState({text:e.target.value})
  }

  render(){

    const text=this.state.text;
    const charCount=text.length;
    return(
      <div>
        <h2>Character Count</h2>
        <textarea 
        cols={20}
        rows={5}
        placeholder='Type Your post here' 
        value={this.text} 
        onChange={this.handleChage}
        ></textarea>
        <p>Character Count: {charCount} </p>
      </div>
    )
  }

}

export default App