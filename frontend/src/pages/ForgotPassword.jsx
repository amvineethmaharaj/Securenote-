import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axiosInstance from '../utils/axiosInstance';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        setError(null);
        setMessage(null);
        setLoading(true);

        try {
            const response = await axiosInstance.post('/auth/forgot-password', { email });
            setMessage(response.data.message);
        } catch (error) {
            setError(error.response?.data?.message || "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <div className='flex items-center justify-center mt-28'>
                <div className='w-96 border rounded bg-white px-7 py-10'>
                    {!message ? (
                        <form onSubmit={handleForgotPassword}>
                            <h4 className='text-2xl mb-7'>Forgot Password</h4>

                            <input
                                type="text"
                                placeholder='Email'
                                className='input-box'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            {error && <p className='text-red-500 text-xs pb-1'>{error}</p>}

                            <button type='submit' className='btn-primary' disabled={loading}>
                                {loading ? "Sending..." : "Send Reset Link"}
                            </button>

                            <p className='text-sm text-center mt-4'>
                                Remember your password?{' '}
                                <Link to="/login" className='font-medium text-primary underline'>
                                    Login
                                </Link>
                            </p>
                        </form>
                    ) : (
                        <div className='text-center'>
                            <h4 className='text-2xl mb-4 text-green-600'>Instructions Sent!</h4>
                            <p className='text-sm text-slate-600 mb-6'>
                                {message}
                            </p>

                            <div className='bg-blue-50 p-4 rounded-md mb-6 text-left'>
                                <p className='text-xs text-blue-800 font-medium mb-1'>Next Steps:</p>
                                <ul className='text-xs text-blue-700 list-disc list-inside space-y-1'>
                                    <li>Check your email inbox (and spam folder).</li>
                                    <li>Click the link in the email to set a new password.</li>
                                    <li className='font-bold text-blue-900'>Testing Tip: If you don't receive an email, check your backend terminal for the reset link!</li>
                                </ul>
                            </div>

                            <Link to="/login" className='btn-primary block text-center'>
                                Back to Login
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ForgotPassword;
