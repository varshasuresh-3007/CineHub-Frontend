import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Auth from '../src/users/component/Auth.jsx'
import UserHome from './users/component/UserHome.jsx'
import 'react-toastify/dist/ReactToastify.css';
import AdminHome from './admin/components/AdminHome.jsx'
import Profile from './users/component/Profile.jsx'
import Subscribe from './users/component/Subscribe.jsx'
import SuccessPay from './users/component/SuccessPay.jsx'
import Works from './users/component/Works.jsx'
import ViewContent from './users/component/ViewContent.jsx'
import Creator from './users/component/Creator.jsx'
import About from './users/component/About.jsx'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/login' element={<Auth></Auth>}></Route>
      <Route path='/register' element={<Auth register></Auth>}></Route>
      <Route path='/userhome' element={<UserHome></UserHome>}></Route>
      <Route path='/adminhome' element={<AdminHome></AdminHome>}></Route>
      <Route path='/profile' element={<Profile></Profile>}></Route>
      <Route path='/subscribe' element={<Subscribe/>}></Route>
      <Route path='/success' element={<SuccessPay/>}></Route>
      <Route path='/allworks' element={<Works/>}></Route>
      <Route path='/viewcontent/:id' element={<ViewContent/>}></Route>
      <Route path='/creators' element={<Creator/>}></Route>
      <Route path='/about' element={<About/>}></Route>
    </Routes>
  
  
    </>
  )
}

export default App
