import React, { useState } from 'react';
import Register from "./components/Register";
import Show from "./components/Show";
import "./App.css"

const App = () => {
  const [userData, setUserData] = useState(null);

  const handleUserRegister = (data) => {
    setUserData(data);
  };

  const resetData = () => {
    setUserData(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
      
      <div className="
        w-full max-w-lg p-8 rounded-2xl shadow-lg bg-white
        border border-gray-200 space-y-6
      ">
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            User Registration
          </h1>
          <p className="text-gray-500 mt-1">
            Please fill in the form below
          </p>
        </div>

        {/* Form */}
        <Register onRegister={handleUserRegister} />

        {userData && (
          <>
            <button 
              onClick={resetData}
              className="
                w-full py-3 rounded-lg font-medium 
                bg-gradient-to-r from-[#4647] to-[#99cfa655] hover:text-white
                transition-all duration-200
              "
            >
              Reset Data
            </button>

            <div className="
              rounded-xl p-5 bg-gray-50 border border-gray-200 shadow-sm
            ">
              <Show userData={userData} />
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default App;