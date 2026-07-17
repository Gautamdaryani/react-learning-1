import { StrictMode } from 'react'
// import reactLogo from './react-logo.png'
// import {createElement} from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import './index.css'



const root= createRoot(document.getElementById('root'))
// const reactElement=createElement("h1",null,"Hello from create Element!")
// const reactElement = <h1>Hello from JSX!</h1>
root.render(
  // <div>
  //   <img src="https://cdn.freebiesupply.com/logos/large/2x/react-1-logo-png-transparent.png" alt="React Logo" width="200" height="200"/>
  //   <h1>Fun Facts about React!</h1>
  //   <ul>
  //     <li>Was first realeased in 2013</li>
  //     <li>Was originlly created by jorden walton</li>
  //     <li>Has well over 200k stars on GitHub</li>
  //     <li>Is maintained by Meta</li>
  //     <li>powers thousands of enterprise apps , including mobile apps</li>
  //   </ul>
  // </div>
  <App/ >
)
