import { Route, Routes } from "react-router-dom";
import Navbar from "./components/NavBar";
import ShortenUrlPage from "./components/ShortenUrlPage";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import AboutPage from "./components/AboutPage";
import RegisterPage from "./components/RegisterPage";
import DashboardLayout from "./components/Dashboard/DashboardLayout";
import Login from "./components/Login";
import PrivateRoute from "./PrivateRoute";
import ErrorPage from "./ErrorPage";
const AppRouter =()=>{
    return (
        <>
    <Navbar/>
    <Toaster position="bottom-center"/>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/about' element={<AboutPage/>}/>
      <Route path='/register' element={<PrivateRoute publicPage={true}><RegisterPage/></PrivateRoute>}/>
      <Route path='/login' element={<PrivateRoute publicPage={true}><Login/></PrivateRoute>}/>
      <Route path='/dashboard' element={<PrivateRoute publicPage={false}><DashboardLayout/></PrivateRoute>}></Route>
      <Route path='*' element={<ErrorPage/>}></Route>
      <Route path='/error' element={<ErrorPage message="We can't find the page you're looking for"/>}></Route>
    </Routes>
    <Footer/>

        </>
    )
}
export default AppRouter;
export const SubDomainRouter =()=>{
    return(
        <>
        <Routes>
            <Route path="/:url" element={<ShortenUrlPage/>}></Route>
        </Routes>
        </>
    ) 
}