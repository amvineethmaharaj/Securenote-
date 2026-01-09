import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import Navbar from '../components/Navbar';

import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const SignUp = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isShowPassword, setIsShowPassword] = useState(false);
    const navigate = useNavigate();

    const toggleShowPassword = () => {
        setIsShowPassword(!isShowPassword);
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            const response = await axiosInstance.post('/auth/register', {
                name,
                email,
                password
            });

            if (response.data && response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('userInfo', JSON.stringify(response.data));
                navigate('/dashboard');
            }
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("An unexpected error occurred. Please try again.");
            }
        }
    };

    return (
        <div className='flex items-center justify-center min-h-screen bg-cover bg-center relative overflow-hidden' style={{ backgroundImage: "url('/assets/bg-auth.png')" }}>
            {/* Dark overlay for better contrast */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

            <div className='w-96 border border-white/20 rounded-2xl bg-white/10 backdrop-blur-md p-10 shadow-2xl relative z-10 animate-fade-in-up transition-all duration-300 hover:shadow-indigo-500/20'>
                <form onSubmit={handleSignUp}>
                    <h4 className='text-3xl font-bold mb-8 text-white text-center tracking-wide drop-shadow-md'>Create Account</h4>

                    <div className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder='Name'
                            className='input-box text-white placeholder-gray-300 border-white/20 bg-white/5 focus:bg-white/10 hover:bg-white/10 transition-colors'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder='Email'
                            className='input-box text-white placeholder-gray-300 border-white/20 bg-white/5 focus:bg-white/10 hover:bg-white/10 transition-colors'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <div className='flex items-center bg-white/5 border border-white/20 rounded px-3 mb-2 focus-within:bg-white/10 hover:bg-white/10 transition-all'>
                            <input
                                type={isShowPassword ? "text" : "password"}
                                placeholder='Password'
                                className='w-full text-sm bg-transparent outline-none py-2 text-white placeholder-gray-300'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {isShowPassword ? (
                                <FaRegEye
                                    size={22}
                                    className="text-white/70 cursor-pointer hover:text-white transition-colors"
                                    onClick={() => toggleShowPassword()}
                                />
                            ) : (
                                <FaRegEyeSlash
                                    size={22}
                                    className="text-white/70 cursor-pointer hover:text-white transition-colors"
                                    onClick={() => toggleShowPassword()}
                                />
                            )}
                        </div>
                    </div>

                    {error && <p className='text-red-300 text-xs pb-1 shadow-sm font-medium'>{error}</p>}

                    <button type="submit" className='btn-primary mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 shadow-lg hover:shadow-indigo-500/30 transition-all'>
                        SIGN UP
                    </button>

                    <p className='text-sm text-center mt-6 text-gray-200'>
                        Already have an account?{" "}
                        <Link to='/login' className='font-medium text-indigo-300 underline hover:text-white transition-colors'>
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
