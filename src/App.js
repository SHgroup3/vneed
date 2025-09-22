import React from 'react';
import { BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./pages/login";
import SignUp from './pages/signup';


export default function App() {
  return (
    <BrowserRouter>
    <div className="min-h-screen bg-gray-50 text-gray-800">
      
      <header className="bg-white shadow-sm  top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <img src='https://app.vneed.com/img/logo.54211952.png' alt='logo.54211952'/>
              
            </div>
          </div>
      
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-indigo-600 hover:underline">About</a>
            <a className="hover:text-indigo-600 hover:underline" href="#Stores">Convenience Stores</a>
            <a className="hover:text-indigo-600 hover:underline" href="#gallery">Home Chefs</a>
            <a className="hover:text-indigo-600 hover:underline" href="#pricing">Why Choose us</a>
            <a className="hover:text-indigo-600 hover:underline" href="#contact">Community</a>
          </nav>
           
         
          

           
          <div className="flex items-center gap-3">
          <Link 
          to="/login" 
          className="ml-auto px-4 py-2 bg-white text-green-900 rounded-lg hover:bg-white-700"
        >
          Login
        </Link>
        <Link to="/signup"
        className="ml-auto px-4 py-2 bg-green-800 text-white rounded-lg hover:bg-green-700"
        >
          SignUp
        </Link>
        
          </div>
        </div>
      
      </header>
      <Routes>
        <Route
        path='/'
        element={
          <div>
<div class="bg-[#f3fdf8] py-16 px-8 md:px-24 flex flex-col-reverse lg:flex-row items-center justify-between">
  

  <div class="w-full lg:w-1/2 space-y-6">
    <h2 class="text-3xl fond-bold.text font-semibold">Your Ultimate</h2>
    <h1 class="text-4xl md:text-5xl font-bold text-[#3b5c46]">
      Halal Delivery <br />
      <span class="text-black">Marketplace !</span>
    </h1>
    <p class="text-gray-700 text-base md:text-lg">
      Indulge in the Finest Halal Delights, Delivered to your
      <a href="#" class="text-[#2d9379] font-medium underline">Doorstep!</a>
    </p>

    
    <div class="flex items-center mt-4 max-w-md">
      <input type="text" placeholder="Search for a place"
        class="w-full px-5 py-3 rounded-l-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d9379]" />
      <button class="bg-[#2d9379] px-5 py-3 text-white rounded-r-full hover:bg-[#24725f]">
        &#10140;
      </button>
    </div> 
    



    <div class="flex items-center space-x-3 mt-4">
      <img src="https://app.vneed.com/img/person3.31b602bf.png" alt="person3.31b602bf" class="w-10 h-10 rounded-full" />
      <div>
        <p class="text-sm font-semibold">Our Happy Customers</p>
        <p class="text-sm text-yellow-500 font-medium">⭐ 4.8 (15.2k Reviews)</p>
      </div>
    </div>
  </div>

  
  <div class="w-full lg:w-1/2 flex justify-center lg:justify-end gap-4 mb-10 lg:mb-0">
    <img src="https://app.vneed.com/img/kabob.eaf811b2.png" alt class="absolute top-[] right-[420px] w-[350px] md:hidden lg:block" />
    <img src="https://app.vneed.com/img/chicked.f1eb1ad2.png" alt class="absolute top-[80px] right-[-130px] z-[5] w-[550px]"/>
  </div>
</div>
  
<div 
  id="about" 
  className="flex flex-col md:flex-row items-center justify-between px-8 py-16 bg-gray-50"
>
  <div className="md:w-1/2 space-y-6">
    <h1 className="text-4xl font-bold text-gray-900">
      About vneed
    </h1>
    <p className="text-lg text-gray-600">
      Are you craving authentic Halal cuisine? Look no further! Vneed.com brings
      you a one-of-a-kind Halal delivery marketplace, connecting convenience
      stores and talented home chefs to bring the best of Halal food right to
      your table.
    </p>
    <button className="px-6 py-3 bg-green-900 text-white rounded-xl shadow hover:bg-blue-700 transition">
      Get vneed
    </button>
  </div>

  <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
    <img
      src="https://vneed.com/img/aboutchicken.af62b2fe.png"
      alt="aboutchicken.af62b2fe"
      className="rounded-2xl shadow-lg"
    />
  </div>
</div>
 <div
      id='pricing'
      className="justify-center text-4xl text-center font-bold text-[#000000]">
      <h2> Why Choose Vneed</h2>
    </div>
    <div className="bg-[#f3fdf8] py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        
       
        <div className="space-y-12">
          
          <div>
            <img
              src="https://vneed.com/img/chbucket.8180577d.svg"
              alt="variety"
              className="w-20 h-20 mb-3 size-10"
            />
            <h3 className="text-xl font-bold text-gray-900">Unmatched variety</h3>
            <p className="text-gray-600">
              We curate an extensive collection of Halal-certified products and dishes,
              ensuring you have access to a wide range of authentic choices.
            </p>
          </div>

         
          <div>
            <img
              src="https://vneed.com/img/localstore.d6c8f561.svg"
              alt="local businesses"
              className="w-20 h-20 mb-3"
            />
            <h3 className="text-xl font-bold text-gray-900">Empowering Local Businesses</h3>
            <p className="text-gray-600">
              By joining our marketplace, you contribute to the growth of local
              convenience stores and home chefs, supporting their dreams and aspirations.
            </p>
          </div>
        </div>

        
        <div className="flex justify-center">
          <img
            src="https://vneed.com/img/whyusvneed.37899c38.png" 
            alt="food"
            className="w-72 md:w-96 rounded-full shadow-lg"
          />
        </div>

       
        <div className="space-y-12">
         
          <div>
            <img
              src="https://vneed.com/img/delivery.0a87c5df.svg"
              alt="convenience"
              className="w-20 h-20 mb-3"
            />
            <h3 className="text-xl font-bold text-gray-900">Seamless Convenience</h3>
            <p className="text-gray-600">
              With user-friendly interfaces and efficient order management, Vneed.com
              makes the entire process simple for both buyers and sellers.
            </p>
          </div>

          
          <div>
            <img
              src="https://vneed.com/img/halalassurance.1b23a1a5.svg"
              alt="halal assurance"
              className="w-20 h-20 mb-3"
            />
            <h3 className="text-xl font-bold text-gray-900">Trustworthy Halal Assurance</h3>
            <p className="text-gray-600">
              Rest easy knowing that all products and meals on Vneed.com adhere to
              the highest Halal standards, providing you with peace of mind.
            </p>
          </div>
        </div>

      </div>
    </div>
    <div 
        id='Stores'
        className="flex flex-col md:flex-row items-center justify-between px-8 py-16 bg-gray-50">
      
      
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl text-gray-900 font-bold text-[50px]">
        For Convenience Stores
        </h1>
        <p className="text-lg text-gray-600">
        Expand your Halal offerings with our diverse selection of products. From ready-to-eat meals and snacks to beverages and groceries, our platform empowers you to cater to the diverse tastes of your customers. Partner with us to grow your business and become a go-to destination for Halal enthusiasts. </p>
        <button className="px-6 py-3 bg-green-900 text-white rounded-full shadow hover:bg-blue-700 transition">
          Join Us →
        </button>
      </div>


      <div 
      className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <img
          src="https://vneed.com/img/convenience.4b447d81.png"
          alt="convenience.4b447d81"
          className="w-[550px] shadow-lg"
        />
      </div>
    </div>
    <section
    id='gallery'
    class="wrapper p-4 md:py-20 flex items-center justify-between font-jakarta">
      <div class="flex-[3] md:flex justify-start hidden">
        <img src="https://app.vneed.com/img/home.bc9cca68.png" alt="home.bc9cca68" class="w-[450px]"/>
          </div>
          <div class="flex-[3] flex flex-col gap-6 md:items-start items-center">
            <h3 class="text-[24px] md:text-[3rem] text-[#000000] font-bold text-center md:text-left"> 
            For Home Chefs </h3><p class="text-base font-normal leading-8 text-center md:text-left">
               Vneed invites you to be part of an exciting “culinary” revolution. Elevate your cooking from a 
               passion to a business by partnering with us to serve people with delectable delights, 
               captivate taste buds, and for you to savour the sweet taste of success. 
               Embrace financial freedom while indulging in your love for cooking. 
               Register with Vneed today and let your journey towards culinary entrepreneurship begin! </p>
               <a href="/partner/homechef" class="">
                <button class="w-[135px] text-white flex items-center bg-primaryGreen rounded-full gap-2 py-3 px-6 font-semibold"> Join us <div><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" fill="white">
                  </path></svg>
                  </div></button></a></div>
    </section>
  
    <div
    id='contact' 
    className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto bg-[#2d4f42] rounded-3xl text-center md:text-left text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-12">
        
        
        <div className="flex-shrink-0 mb-6 md:mb-0 md:w-1/3 flex justify-center md:justify-start">
          <img
            src="https://vneed.com/img/chef.90a902e7.png"
            alt class="absolute bottom-[0px] left-[0px] md:w-[350px] md:block hidden"
          />
        </div>

        <div className="md:w-1/3 text-center md:text-left space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold ">Get a Job with Vneed!</h2>
          <p className="text-base md:text-lg text-gray-200">
Are you a convenience store owner or a talented home chef? To: Seeking a job? Become a member of the Vneed Community! Join us for exciting opportunities in the Halal food industry. Elevate your career with us today!
          </p>
          <button className="mt-4 px-6 py-3 bg-white text-[#2d4f42] font-medium rounded-full shadow hover:bg-gray-100 transition flex items-center gap-2 mx-auto md:mx-0">
            Join our Community →
          </button>
        </div>
        

        
        <div className="flex-shrink-0 mt-6 md:mt-0 md:w-1/3 flex justify-center md:justify-end">
          <img
            src="https://vneed.com/img/checffood.d39ba9fc.png" // Replace with your chicken image URL
            alt class="absolute bottom-0 right-0 w-[250px] md:block hidden"

          />
        </div>
      </div>
    </div>
    <footer class="bg-[#F1F8F5] md:h-[380px]">
    <div class="wrapper md:py-14 flex py-4 px-4 md:items-center justify-between md:flex-row flex-col"><div class="flex items-center flex-row md:flex-col gap-4 mb-4">
    <img src="https://vneed.com/img/vneedfooterlogo.68200ef6.svg" alt="" class="w-[64px] md:w-[128px]"></img>
      <p class="text-[14px] text-black text-center">
    Indulge in the Finest Halal Delights,</p>
   <p class="text-[14px] text-black text-center">Delivered to Your Doorstep! </p>
     </div><div class="flex flex-col md:gap-5 gap-1">
     <h4 class="text-[18px] font-bold text-[#000000]">Company
     </h4><p class="text-[16px] font-medium text-grey-600 cursor-pointer"> Home </p>
     <p class="text-[16px] font-medium text-grey-600 cursor-pointer"> About Us </p>
     <p class="text-[16px] font-medium text-grey-600 cursor-pointer"> Why Choose us </p>
     </div><div class="flex flex-col md:gap-5 gap-1">
     <h4 class="text-[18px] font-bold text-[#000000]">Contact</h4>
     <a href="/partner/joinrider" class=""><p class="text-[16px] font-medium text-grey-600">
     Partner with us</p></a><a href="/partner/joinconvenience" class="">
     <p class="text-[16px] font-medium text-grey-600">Join us</p></a>
     </div><div class="flex flex-col md:gap-5 gap-1"><h4 class="text-[18px] font-bold text-[#000000]">Legal</h4>
     <p class="text-[16px] font-medium text-grey-600 cursor-pointer"> Term &amp; Conditions </p>
     <a href="/privacy-policy" class=""><p class="text-[16px] font-medium text-grey-600 cursor-pointer"> Privacy Policy </p></a></div></div><div class="flex-col md:flex-row border-t-1 border-gray-100 wrapper gap-2 flex items-center justify-between py-4"><div><p class="text-center">2023 © vneed. All rights reserved.</p></div><div class="flex items-center gap-4"><button class="w-[36px] h-[36px] bg-[#d5ded9] flex items-center justify-center rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
     <path d="M14.793 2.5H17.3486L11.7653 8.85385L18.3337 17.5H13.1906L9.16246 12.2562L4.5533 17.5H1.99611L7.96806 10.7038L1.66699 2.5H6.94054L10.5817 7.29308L14.793 2.5ZM13.896 15.9769H15.3121L6.17106 3.94308H4.65141L13.896 15.9769Z" fill="#456759">
     </path></svg>
     </button><button class="w-[36px] h-[36px] bg-[#d5ded9] flex items-center justify-center rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M19.1669 8.09165C19.2081 6.89886 18.9472 5.715 18.4085 4.64999C18.043 4.21299 17.5358 3.91808 16.9752 3.81665C14.6565 3.60626 12.3281 3.52002 10.0002 3.55832C7.68072 3.51829 5.36078 3.60174 3.05019 3.80832C2.59337 3.89142 2.17062 4.10569 1.83352 4.42499C1.08352 5.11665 1.00019 6.29999 0.916852 7.29999C0.795945 9.09796 0.795945 10.902 0.916852 12.7C0.94096 13.2628 1.02476 13.8215 1.16685 14.3667C1.26733 14.7875 1.47062 15.1769 1.75852 15.5C2.09791 15.8362 2.53051 16.0627 3.00019 16.15C4.79678 16.3718 6.60703 16.4637 8.41685 16.425C11.3335 16.4667 13.8919 16.425 16.9169 16.1917C17.3981 16.1097 17.8428 15.8829 18.1919 15.5417C18.4252 15.3082 18.5994 15.0226 18.7002 14.7083C18.9982 13.7938 19.1446 12.8367 19.1335 11.875C19.1669 11.4083 19.1669 8.59165 19.1669 8.09165ZM8.11685 12.375V7.21665L13.0502 9.80832C11.6669 10.575 9.84185 11.4417 8.11685 12.375Z" fill="#456759"></path></svg></button>
     <button class="w-[36px] h-[36px] bg-[#d5ded9] flex items-center justify-center rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12.6005 4.43344H14.1671V1.78344C13.4086 1.70456 12.6464 1.66562 11.8838 1.66677C9.61712 1.66677 8.06712 3.05011 8.06712 5.58344V7.76677H5.50879V10.7334H8.06712V18.3334H11.1338V10.7334H13.6838L14.0671 7.76677H11.1338V5.87511C11.1338 5.00011 11.3671 4.43344 12.6005 4.43344Z" fill="#456759"></path></svg></button><button class="w-[36px] h-[36px] bg-[#d5ded9] flex items-center justify-center rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10.0003 7.93341C9.59158 7.93341 9.19201 8.05462 8.85215 8.28171C8.51229 8.5088 8.2474 8.83157 8.09097 9.2092C7.93455 9.58684 7.89363 10.0024 7.97337 10.4033C8.05311 10.8042 8.24994 11.1724 8.53897 11.4614C8.828 11.7505 9.19624 11.9473 9.59714 12.027C9.99803 12.1068 10.4136 12.0659 10.7912 11.9094C11.1688 11.753 11.4916 11.4881 11.7187 11.1483C11.9458 10.8084 12.067 10.4088 12.067 10.0001C12.067 9.72868 12.0135 9.45994 11.9097 9.2092C11.8058 8.95846 11.6536 8.73063 11.4617 8.53873C11.2698 8.34682 11.0419 8.19459 10.7912 8.09073C10.5405 7.98687 10.2717 7.93341 10.0003 7.93341ZM18.2753 5.89175C18.2709 5.24821 18.1524 4.61056 17.9253 4.00841C17.7581 3.5678 17.4993 3.16766 17.166 2.8344C16.8327 2.50115 16.4326 2.24235 15.992 2.07508C15.3898 1.84797 14.7522 1.72947 14.1087 1.72508C13.0337 1.66675 12.717 1.66675 10.0003 1.66675C7.28366 1.66675 6.96699 1.66675 5.89199 1.72508C5.24846 1.72947 4.6108 1.84797 4.00866 2.07508C3.56804 2.24235 3.1679 2.50115 2.83465 2.8344C2.50139 3.16766 2.24259 3.5678 2.07533 4.00841C1.84821 4.61056 1.72971 5.24821 1.72533 5.89175C1.66699 6.96675 1.66699 7.28341 1.66699 10.0001C1.66699 12.7167 1.66699 13.0334 1.72533 14.1084C1.7343 14.7542 1.85264 15.3938 2.07533 16.0001C2.24185 16.4387 2.50043 16.8365 2.83366 17.1667C3.16549 17.502 3.56648 17.7608 4.00866 17.9251C4.6108 18.1522 5.24846 18.2707 5.89199 18.2751C6.96699 18.3334 7.28366 18.3334 10.0003 18.3334C12.717 18.3334 13.0337 18.3334 14.1087 18.2751C14.7522 18.2707 15.3898 18.1522 15.992 17.9251C16.4342 17.7608 16.8352 17.502 17.167 17.1667C17.5002 16.8365 17.7588 16.4387 17.9253 16.0001C18.1522 15.395 18.2707 14.7546 18.2753 14.1084C18.3337 13.0334 18.3337 12.7167 18.3337 10.0001C18.3337 7.28341 18.3337 6.96675 18.2753 5.89175ZM16.1587 12.5584C16.1319 13.0727 16.0222 13.5792 15.8337 14.0584C15.6719 14.4582 15.4314 14.8213 15.1265 15.1262C14.8215 15.4311 14.4584 15.6716 14.0587 15.8334C13.5749 16.0114 13.0656 16.1099 12.5503 16.1251C11.892 16.1251 11.717 16.1251 10.0003 16.1251C8.28366 16.1251 8.10866 16.1251 7.45033 16.1251C6.9351 16.1099 6.42573 16.0114 5.94199 15.8334C5.52874 15.6798 5.15556 15.4349 4.85033 15.1167C4.54838 14.8178 4.3152 14.4566 4.16699 14.0584C3.98829 13.5752 3.8925 13.0652 3.88366 12.5501C3.88366 11.8917 3.88366 11.7167 3.88366 10.0001C3.88366 8.28341 3.88366 8.10841 3.88366 7.45008C3.8925 6.93494 3.98829 6.42499 4.16699 5.94175C4.32056 5.5285 4.56555 5.15531 4.88366 4.85008C5.18394 4.54977 5.54471 4.31683 5.94199 4.16675C6.42573 3.98875 6.9351 3.89026 7.45033 3.87508C8.10866 3.87508 8.28366 3.87508 10.0003 3.87508C11.717 3.87508 11.892 3.87508 12.5503 3.87508C13.0656 3.89026 13.5749 3.98875 14.0587 4.16675C14.4719 4.32032 14.8451 4.56531 15.1503 4.88341C15.4523 5.18237 15.6855 5.54352 15.8337 5.94175C16.0117 6.42549 16.1102 6.93486 16.1253 7.45008C16.1253 8.10841 16.1253 8.28341 16.1253 10.0001C16.1253 11.7167 16.1837 11.8917 16.1587 12.5501V12.5584ZM14.8253 6.35841C14.7261 6.08923 14.5697 5.84478 14.3668 5.64193C14.164 5.43907 13.9195 5.28263 13.6503 5.18341C13.2807 5.0553 12.8914 4.99324 12.5003 5.00008C11.8503 5.00008 11.667 5.00008 10.0003 5.00008C8.33366 5.00008 8.15033 5.00008 7.50033 5.00008C7.10721 5.00392 6.71788 5.07728 6.35033 5.21675C6.08527 5.31146 5.8434 5.46151 5.64081 5.65692C5.43822 5.85232 5.27954 6.08861 5.17533 6.35008C5.05431 6.72122 4.99518 7.10974 5.00033 7.50008C5.00033 8.15008 5.00033 8.33341 5.00033 10.0001C5.00033 11.6667 5.00033 11.8501 5.00033 12.5001C5.00859 12.8927 5.0818 13.2813 5.21699 13.6501C5.31621 13.9193 5.47265 14.1637 5.6755 14.3666C5.87836 14.5694 6.12281 14.7259 6.39199 14.8251C6.74755 14.9558 7.1217 15.029 7.50033 15.0417C8.15033 15.0417 8.33366 15.0417 10.0003 15.0417C11.667 15.0417 11.8503 15.0417 12.5003 15.0417C12.8934 15.0379 13.2828 14.9646 13.6503 14.8251C13.9195 14.7259 14.164 14.5694 14.3668 14.3666C14.5697 14.1637 14.7261 13.9193 14.8253 13.6501C14.9648 13.2825 15.0381 12.8932 15.042 12.5001C15.042 11.8501 15.042 11.6667 15.042 10.0001C15.042 8.33341 15.042 8.15008 15.042 7.50008C15.0422 7.10658 14.9687 6.71652 14.8253 6.35008V6.35841ZM10.0003 13.1834C9.58268 13.1834 9.16913 13.101 8.78338 12.9409C8.39762 12.7809 8.04725 12.5462 7.75231 12.2505C7.45737 11.9548 7.22368 11.6038 7.06461 11.2177C6.90554 10.8315 6.82423 10.4177 6.82533 10.0001C6.82533 9.37012 7.01224 8.75433 7.3624 8.23065C7.71256 7.70698 8.21022 7.29897 8.79238 7.05828C9.37455 6.81758 10.015 6.75503 10.6328 6.87854C11.2505 7.00204 11.8177 7.30606 12.2626 7.75209C12.7074 8.19812 13.01 8.76611 13.1318 9.38417C13.2537 10.0022 13.1895 10.6425 12.9473 11.2241C12.7051 11.8056 12.2957 12.3022 11.7712 12.651C11.2466 12.9998 10.6303 13.1851 10.0003 13.1834ZM13.3337 7.44175C13.1494 7.42225 12.979 7.33527 12.8551 7.19756C12.7312 7.05985 12.6626 6.88116 12.6626 6.69591C12.6626 6.51067 12.7312 6.33198 12.8551 6.19427C12.979 6.05656 13.1494 5.96958 13.3337 5.95008C13.5179 5.96958 13.6884 6.05656 13.8123 6.19427C13.9362 6.33198 14.0047 6.51067 14.0047 6.69591C14.0047 6.88116 13.9362 7.05985 13.8123 7.19756C13.6884 7.33527 13.5179 7.42225 13.3337 7.44175Z" fill="#456759"></path></svg></button>
     </div>
     </div>
     </footer>
      <div>
        
      </div>
      </div>
      }
        />
      <Route path="/login" element={<Login />} />
      <Route path='/signup' element={<SignUp />} />
      </Routes>
      

    </div>
    <ToastContainer />
  
   </BrowserRouter>
    
)
}