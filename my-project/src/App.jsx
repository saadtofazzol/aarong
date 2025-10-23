
import React from 'react';
import Navber from './Layout/Navber';
import { Route, Routes } from 'react-router-dom';
import Home from './Page/Home';
import About from './Page/About';
import AutumnSale from './Page/AutumnSale';
import Jewellery from './Page/Jewellery';
import Kids from './Page/Kids';
import Man from './Page/Man';
import SkinAndHair from './Page/SkinAndHair';
import Wedding from './Page/Wedding';
import Woman from './Page/Woman';
import Login from './User/Login';
import Register from './User/Register';

const App = () => {
  
  
  return (
    <div>
    
    
     <Navber/>

     <Routes>

     <Route path='/' element={<Home/>}/>
     
     <Route path='/about' element={<About/>}/>

     <Route path='/autumnnsale' element={<AutumnSale/>}/>
     
     <Route path='/jewellery' element={<Jewellery/>}/>

     <Route path='/kids' element={<Kids/>}/>

     <Route path='/man' element={<Man/>}/>

     <Route path='/skinandhair' element={<SkinAndHair/>}/>

     <Route path='/wedding' element={<Wedding/>}/>

     <Route path='/woman' element={<Woman/>}/>

     <Route path='/login' element={<Login/>}/>

      <Route path='/register' element={<Register/>}/>









     </Routes>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </div>

  );
};

export default App;