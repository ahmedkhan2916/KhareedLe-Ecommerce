
import './App.css';


import { BrowserRouter as Router, Routes, Route ,Navigate} from 'react-router-dom';
import { useDispatch,useSelector } from 'react-redux';
import { useEffect } from 'react';

import Home from './components/Home.js';
import Purchasing_page from './pages/Purchasing_page.js';
import Login from './pages/login.js';
import Signup from "./pages/signup.js";
import Chatbot from "./pages/Chatbot.js";
import CustomerReviews from './pages/CustomerReviews.js';
import ShippingAddress from './pages/ShippingAddress.js';
import FerrisWheel from './components/FerrisWheel.js';
import Address from './pages/Address.js';
import PaymentGateway from './pages/PaymentGateway.js';
import CongratsPage from "./pages/CongratsPage.js"
import Confetti from "./pages/Confetti.js";
import CartPage from "./pages/New_Cart_Page_Design.js";
import RazorpayButton from "./components/RazorpayButton.js";
import GsapAnimation from './pages/GsapAnimation.js';
import OrdersPage from "./pages/Orders.js";
import ProtectedRoute from "../src/ProtectedRoute.js";
import { increment, fetchBagData,refreshToken,fetchUserID} from './store/dataSlice.js';
import FilterSearch from './components/FilterSearch.js';
import FilteredByUserSearch from './pages/FilteredByUserSearch.js';
import ProductCategoryClicked from './components/ProductCategoryClicked.js';
import AdminDashboard from "./pages/Admin/AdminDashboard.js";
import AdminProducts from "./pages/Admin/products.js"
import SideBarAdDashboard from './pages/Admin/SideBarAdDashboard.js';
import AdminAddProduct from './pages/Admin/AddProductAdmin.js';
import VRSHOWROOM from "./pages/VirtualStore.js";
import AdminLoginPage from './pages/Admin/AdminLoginPage.js';
import AdminSignupPage from './pages/Admin/AdminSignupPage.js';
import AnimationTest from './virtual/AnimationTest.js';
import Aboutus from './pages/Aboutus.js';
import ContactUs from "./pages/ContactUs.js";


function App() {

  // const [log,setLogin]=useState(1)

  const { token, status,errorAccess  } = useSelector((state) => state.userAuth);
  const {UserID,StatusID,ErrorID}=useSelector((state)=>state.fetchID);
  // const { totalBag,statusTotalBag,errorBagTotal,}=useSelector((state)=>
 // const [signal,setSignal]=useState(false);


  const dispatch = useDispatch();

  //  useEffect(()=>{

  //   if(token && UserID)
  //   {
  //     setSignal(true); // Set signal to true to indicate that data fetching is complete
  //   }



  //  },[token,UserID])

  // 1. On load, get accessToken using refreshToken stored in cookie




  // 3. Once userId is available, fetch user's data (bag, cart, etc.)
  // useEffect(() => {
  //   if (userId) {
  //     dispatch(fetchBagData(userId));
  //     dispatch(fetchCartData(userId));
  //     // add more: fetchOrders(userId), fetchWishlist(userId) etc.
  //   }
  // }, [userId, dispatch]);









  return (



    
    <div className="App">

                {/* { log ? (
                   <Signup></Signup>
                ) : (

                   <Navbar></Navbar>
          )} */}

<Router>
  
      <Routes>

 <Route path="/" element={ <Home />} />
      <Route path="/users/login" element={<Login />} />
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/product/:id" element={<Purchasing_page/>}/>
        {/* <Route path="users/login" element={<Login/>}/> */}
        <Route path='users/signup' element={<Signup/>}></Route>
        <Route path='users/chatbot' element={<Chatbot/>}></Route>
        <Route path="users/customerreview" element={<CustomerReviews/>}></Route>
        <Route path="users/shipping" element={<ShippingAddress/>}></Route>
        <Route path="users/ferris" element={<FerrisWheel/>}></Route>
        <Route path="users/address" element={<ProtectedRoute><Address/></ProtectedRoute>}></Route>
        <Route path="users/payment" element={<PaymentGateway/>}></Route>
        <Route path="users/completed" element={<CongratsPage/>}></Route>
        <Route path="users/confetti" element={<Confetti/>}> </Route>
        <Route path="users/Cart" element={<CartPage/>}> </Route>
        <Route path="users/Razorpay" element={<RazorpayButton/>}> </Route>
          <Route path="users/Gsap" element={<GsapAnimation/>}> </Route>
           <Route path="users/my-orders" element={<OrdersPage/>}> </Route>
           <Route path="users/filter" element={<FilterSearch/>}> </Route>
           <Route path="users/filteredSearch" element={<FilteredByUserSearch/>}> </Route>
           <Route path="users/ProductByCategory" element={<ProductCategoryClicked/>}> </Route>
            <Route path="users/admin-d" element={<SideBarAdDashboard/>}> </Route>
            <Route path="users/adminproducts" element={<ProtectedRoute><AdminProducts/></ProtectedRoute>}> </Route>
               <Route path="users/admindash" element={<ProtectedRoute><AdminDashboard/></ProtectedRoute>}></Route>
               <Route path="users/adminadd" element={<ProtectedRoute><AdminAddProduct/></ProtectedRoute>}> </Route>
                <Route path="users/VR" element={<VRSHOWROOM/>}> </Route>
                 <Route path="users/admin-login" element={<AdminLoginPage/>}> </Route>
                 <Route path="users/admin-signup" element={<AdminSignupPage/>}> </Route>
               <Route path="users/animate" element={<AnimationTest/>}> </Route>
                <Route path="users/signup-admin" element={<AdminSignupPage/>}> </Route>
                <Route path="users/aboutus" element={<Aboutus/>}> </Route>
                 <Route path="users/contactus" element={<ContactUs/>}> </Route>
      </Routes>
      
</Router>


    </div>
  );
}

export default App;
