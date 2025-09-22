import React from "react";
import { useNavigate} from "react-router-dom";
import {toast} from "react-toastify";

export default function SignUp() {
    const navigate = useNavigate();

    const handleSignUp = (e) => {
        e.preventDefault();
        toast.success("✅ You account has been created!", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "colored",
          });
      
          setTimeout(() => {
            navigate("/");
          }, 3000);
        };
    return(
        <div className="flex items-center justify-center w-[100dvw]">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold justify-center mb-6 text-left text-gray-900">Sign in or SignUp</h2>
            
            <div className="px-4 pb-2"></div>
            <form id="app" onSubmit={handleSignUp}>

                <div className="flex items-center gap-4 mb-4 flex-wrap md:flex-nowrap w-full">
                <div class="flex flex-col w-full"><label class="font-bold pb-2"> First Name </label>
                <input placeholder="First Name" class="w-full bg-gray-150 rounded-lg text-lg py-2 px-4"/>
                </div>
                <div class="flex flex-col w-full">
                    <label class='font-bold pb-2'> Last name </label>
                    <input placeholder="Last Name" class="w-full bg-gray-150 rounded-lg text-lg py-2 px-4">
                    </input>
                </div>
                </div>
                <div class='flex items-center gap-4 '>
                <div class='flex flex-col w-full'>
                    <div class='font-bold'>Email</div>
                    <input placeholder="Required" class="w-full bg-gray-150 rounded-lg text-lg py-2 px-4"></input>
                </div>
                </div>
                <div class='flex items-center gap-4 '>
                <div class='flex flex-col gap-1'>
                    <label className="font-bold pb-2">Country</label>
                    <select id="country" class="w-28 rounded-md bg-coolGray-100 p-2 pl-2"><option value="+1">+1 (US)</option>
                    <option value="+1">+1 (CA)</option>
                    <option value="+61">+61 (AU)</option>
                    <option value="+91">+91 (IND)</option>
                    </select>          
                    </div>
                    <div class='flex flex-col w-full my-2'>
                        <label className="font-bold pb-2">Phone Number</label>
                        <input placeholder="0123456789" class="w-full bg-gray-150 rounded-lg text-lg py-2 px-4"></input>
                    </div>
                </div>
                <div className="flex items-center">
                <div class='flex flex-col gap-4'>
                    <label className="font-bold pb-2">Password</label>
                    <input placeholder="*******" class="w-full bg-gray-150 rounded-lg text-lg py-2 px-4"></input>
                </div>
                </div>
                <div class="flex items-center justify-center text-bsm font-semibold">
                <p>"By tapping “Sign Up” , you agree to Vneed's" 
                 <button type="button">Terms and Conditions</button> "and" 
                 <button type="button">Privacy Policy.</button>
                 </p></div>
                 <div className="flex flex-col ">
                 <button 
            type="submit" 
            className="w-full bg-gray-800 font-bold text-white py-2 rounded-lg hover:bg-green-700"
          >
            Sign Up
          </button>
          </div>
            </form>
            </div>
        </div>
    )
}