import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();

  const handlelogin = (e) => {
    e.preventDefault();

    toast.success("✅ You have successfully logged in!", {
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

  return (
    <div className="flex items-center justify-center max-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-left text-gray-900">
          Sign in or SignUp
        </h2>
        <div className="h-11 bg-green-200 flex items-center justify-center">
          <h6 className="font-normal text-sm text-[#628181] leading-5">
            Sign in to access your credits and discounts
          </h6>
        </div>

        {/* Form submit pe handlelogin call ho raha hai */}
        <form className="space-y-4" onSubmit={handlelogin}>
          <div>
            <h4 className="text-2xl font-bold">Email</h4>
            <input
              type="email"
              placeholder="Required"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900"
              required
            />
          </div>
          <div>
            <h4 className="text-2xl font-bold">Password</h4>
            <input
              type="password"
              placeholder="******"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900"
              required
            />
          </div>
          <div className="text-1xl font-bold">
            <h6>Forget Password ?</h6>
          </div>
          <button
            type="submit"
            className="w-full bg-green-900 text-white py-2 rounded-lg hover:bg-green-700"
          >
            Continue to sign in
          </button>
        </form>
      </div>
    </div>
  );
}
