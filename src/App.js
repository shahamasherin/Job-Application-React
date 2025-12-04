import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register_user from "./components/user/Register_user";
import Company_register from "./components/company/Company_register";
import Login from "./components/Login";
import Admin_home from "./components/Admin_home";
import User_home from "./components/user/User_home";
import Company_home from "./components/company/Company_home";
import View_company from "./components/View_company";
import User_nav from "./components/user/User_nav";
import Company_nav from "./components/company/Company_nav";
import Company_profile from "./components/company/Company_profile";
import Edit_company_profile from "./components/company/Edit_company_profile";
import Change_psswrd from "./components/Change_psswrd";
import User_profile from "./components/user/User_profile";
import Add_job from "./components/company/Add_job";
import View_job from "./components/company/View_job";
import Edit_job from "./components/company/Edit_job";
import View_job_user from "./components/user/View_job_user";
import Apply_job from "./components/user/Apply_job";
import View_request_job from "./components/company/View_request_job";
import Track_applications from "./components/user/Track_applications";
import Forgot_password from "./components/Forgot_password";
import Otp_code from "./components/Otp_code";
import New_forgott_password from "./components/New_forgott_password";
import Notification from "./components/user/Notification";

function App() {
  return (
    <div className="App">
<BrowserRouter>
<Routes>

<Route path='/' element={<Register_user/>}/>
<Route path='/company_register' element={<Company_register/>}/>
<Route path='/login' element={<Login/>}/>
<Route path='/admin_home' element={<Admin_home/>}/>
<Route path='/user_home' element={<User_home/>}/>
<Route path='/company_home' element={<Company_home/>}/>
<Route path='/view_company' element={<View_company/>}/>
<Route path='/user_nav' element={<User_nav/>}/>
<Route path='/company_nav' element={<Company_nav/>}/>
<Route path='/company_profile' element={<Company_profile/>}/>
<Route path='/edit_company_profile' element={<Edit_company_profile/>}/>
<Route path='/changepassword' element={<Change_psswrd/>}/>
<Route path='/user_profile' element={<User_profile/>}/>
<Route path='/add_job' element={<Add_job/>}/>
<Route path='/view_job' element={<View_job/>}/>
<Route path='/edit_job/:id' element={<Edit_job/>}/>
<Route path='/view_job_user' element={<View_job_user/>}/>
<Route path='/apply_job/:id' element={<Apply_job/>}/>
<Route path='/view_request_job' element={<View_request_job/>}/>
<Route path='/track_applications/:id' element={<Track_applications/>}/>
<Route path='/forgot_password' element={<Forgot_password/>}/>
<Route path='/otp_code' element={<Otp_code/>}/>
<Route path='/new_forgott_password' element={<New_forgott_password/>}/>
<Route path='/notification' element={<Notification/>}/>


</Routes>
</BrowserRouter>
    </div>
  );
}

export default App;
