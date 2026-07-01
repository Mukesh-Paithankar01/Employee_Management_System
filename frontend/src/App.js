
import './App.css';
import AddEmployee from './AddEmployee';
import ViewEmployee from './ViewEmployee';
import AdminDashboard from './AdminDashboard';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './Home';
import Contactus from './Contactus';
import Aboutus from './Aboutus';
import Services from './Services';
import ShowEmployee from './ShowEmployee';
import EmployeeDashboard from './EmployeeDashboard';
import RegistrationForm from './RegistrationForm';
import AdminNav from './AdminNav';
import Empnavbar from './Empnavbar';
import Firstpage from './Firstpage';
import CommonNav from './CommonNav';

import ApplyLeave from './ApplyLeave';
import LeaveHistory from './LeaveHistory';
import AdminLeaveManagement from './AdminLeaveManagement';



  
function App() {
  return (
    <div>
      
      <Appcontent></Appcontent>
      
      <Routes>
        <Route path='/addemp' element={<AddEmployee></AddEmployee>}></Route>
        <Route path='/viewemp' element={<ViewEmployee></ViewEmployee>}></Route>
        <Route path='/home' element={<Home></Home>}></Route>
        <Route path='/aboutus' element={<Aboutus></Aboutus>}></Route>
        <Route path='/contactus' element={<Contactus></Contactus>}></Route>
        <Route path='/services' element={<Services></Services>}></Route>
        <Route path='/admindashboard' element={<AdminDashboard></AdminDashboard>}></Route>
        <Route path='/showemp' element={<ShowEmployee></ShowEmployee>}></Route>
        <Route path='/employeedashboard' element={<EmployeeDashboard></EmployeeDashboard>}></Route>
        <Route path='/registeruser' element={<RegistrationForm></RegistrationForm>}></Route>

        <Route path='/applyleave' element={<ApplyLeave />} />
        <Route path='/leavehistory' element={<LeaveHistory />} />
        <Route path='/adminleaves' element={<AdminLeaveManagement />} />


         <Route path="/" element={<Firstpage />} />
        
      </Routes>
      
    </div>
  );
}

export default App;


function Appcontent()
{
  let user=JSON.parse(localStorage.getItem("userinfo"));
     let loggedin=JSON.parse(localStorage.getItem("loggedin"))
     let location=useLocation();

     let publicpages=["/","/home","/aboutus","/contactus","/services"];

  return(
    <div>
     {(loggedin === true &&
        location.pathname !== "/" &&
        location.pathname !== "/registrationform") &&
        (user && user.role.toLowerCase() === "admin" 
          ? <AdminNav></AdminNav>
          : <Empnavbar></Empnavbar>)}

          {
            (!loggedin && !user && publicpages.includes(location.pathname)) && 
            <CommonNav/>
          }
    </div>
  )
}

