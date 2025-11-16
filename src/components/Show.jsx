import React from 'react';

const Data = ({ userData }) => {
  if (!userData) return null;

  return (
    <div
      className="backdrop-blur-lg rounded-3xl p-8 shadow-2xl
                 bg-gradient-to-r from-[#59595e] via-[#202020] to-[#5a5a5a]"
      style={{ border: '1px solid rgba(242, 243, 244, 0.2)' }}
    >
      <h2 className="text-2xl font-bold mb-6 text-white">User Information</h2>

      <div className="space-y-3">
        <div className="p-3 rounded-lg bg-white/10">
          <span className="font-semibold text-[#DED1C6]">Name: </span>
          <span className="text-white">{userData.name}</span>
        </div>

        <div className="p-3 rounded-lg bg-white/10">
          <span className="font-semibold text-[#DED1C6]">Email: </span>
          <span className="text-white">{userData.email}</span>
        </div>
        <div className="p-3 rounded-lg bg-white/10">
          <span className="font-semibold text-[#DED1C6]">Password: </span>
          <span className="text-white">{userData.password}</span>
        </div>

        <div className="p-3 rounded-lg bg-white/10">
          <span className="font-semibold text-[#DED1C6]">Address: </span>
          <span className="text-white">{userData.address}</span>
        </div>

        <div className="p-3 rounded-lg bg-white/10">
          <span className="font-semibold text-[#DED1C6]">Phone: </span>
          <span className="text-white">{userData.phone}</span>
        </div>
      </div>
    </div>
  );
};

export default Data;
