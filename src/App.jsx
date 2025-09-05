import {BrowserRouter, Routes, Route} from 'react-router-dom';
import SmartTeamChatApp from "./component/SmartTeamChatApp";

function App() {

  return (
    <BrowserRouter>
    <Routes>
     <Route exact="true" path='/' element={<SmartTeamChatApp/>} ></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
