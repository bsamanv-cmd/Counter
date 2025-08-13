import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function Button(props) {
  return (
    <button style={{
      backgroundColor: props.color || 'grey',
      margin: 10,
      borderRadius: 50
    }} onClick={props.onClick}>
      {props.text}
    </button>
  )
}

function App() {
  const [ball, setBall] = useState(0)
  const [over, setOver] = useState(0)


  function increase() {
    if (ball <6) {
      setBall(ball + 1)
    }
    else {
      setOver(over + 1)
      setBall(0)
    }
  }
  function dec() {
    if (ball > 0) {
      setBall(ball - 1)
    }
  }
  function reset() {
    setBall(0)
    setOver(0)
  }

  return (
    <>
      <div className="main">
        <div className="frame">
          <div className="notch">
            <div className="notchspace"></div>
            <div className="header"><h2>Ball Counter</h2></div>
          </div>
          <div className="content">
            <div className="balldisplay">
              <p>BALLS: <br />

                {ball}

              </p>
            </div>
            <div className="balls"> 
              {[1,2,3,4,5,6].map((i) => (
                <div
                  key={i}
                  className='ball'
                  style={{
                    backgroundColor:i<=ball?"red":"grey"
                  }}
                ></div>
              ))}
            </div>
            <div className="balldisplay">
              <p>Ovaer: <br />

                {over}

              </p>
            </div>
            <div className="buttons">
              <Button color="green" text="Ball" onClick={increase} />
              <Button color="red" text="Noball" onClick={dec} />
              <Button text="Reset" onClick={reset} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
