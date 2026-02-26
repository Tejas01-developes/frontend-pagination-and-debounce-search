import React from 'react'
import {Route, Routes} from 'react-router-dom';
import Iterms from './pages/Iterms';
const App = () => {
  return (
    <div>
        <Routes>
<Route path='/' element={<Iterms/>}/>

      </Routes>

    </div>
  )
}

export default App
