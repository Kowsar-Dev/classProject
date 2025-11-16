import React, { useState } from 'react';


const RegisterForm = ({ onRegister }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  const inputStyle = {
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(10px)",
    color: "#fff",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const userData = { name, email, password, address, phone };
    onRegister(userData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl p-8 shadow-2xl 
      bg-gradient-to-r from-[#797979] via-[#88939b] to-[#a3b3b8]"
    >
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-xl mb-4 outline-none transition-all duration-300 focus:ring-2"
        style={inputStyle}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-xl mb-4 outline-none transition-all duration-300 focus:ring-2"
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-xl mb-4 outline-none transition-all duration-300 focus:ring-2"
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-xl mb-4 outline-none transition-all duration-300 focus:ring-2"
        style={inputStyle}
      />

      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-xl mb-4 outline-none transition-all duration-300 focus:ring-2"
        style={inputStyle}
      />

      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-xl mb-6 outline-none transition-all duration-300 focus:ring-2"
        style={inputStyle}
      />

      <button
        type="submit"
        className="w-full py-3 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #0F2D4D 0%, #174871 100%)',
          color: '#F2F3F4',
        }}
      >
        Register
      </button>
    </form>
  );
};

export default RegisterForm;
