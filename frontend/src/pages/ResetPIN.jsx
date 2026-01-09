import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axiosInstance from '../utils/axiosInstance';

const ResetPIN = () => {
    const { token } = useParams();
    const navigate = useNavigate();

    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleResetPIN = async (e) => {
        e.preventDefault();
        setError(null);
        setMessage(null);

        if (pin !== confirmPin) {
            setError("PINs do not match");
            return;
        }

        if (pin.length !== 4) {
            setError("PIN must be 4 digits");
            return;
        }

        setLoading(true);

        try {
            const response = await axiosInstance.put(`/notes/reset-pin/${token}`, { pin });
            setMessage(response.data.message);
            setTimeout(() => {
                navigate('/');
            }, 3000);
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
                    <form onSubmit={handleResetPIN}>
                        <h4 className='text-2xl mb-7'>Reset PIN</h4>

                        <input
                            type="password"
                            placeholder='New 4-digit PIN'
                            className='input-box'
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            maxLength={4}
                        />

                        <input
                            type="password"
                            placeholder='Confirm New PIN'
                            className='input-box'
                            value={confirmPin}
                            onChange={(e) => setConfirmPin(e.target.value)}
                            maxLength={4}
                        />

                        {error && <p className='text-red-500 text-xs pb-1'>{error}</p>}
                        {message && <p className='text-green-500 text-xs pb-1'>{message}</p>}

                        <button type='submit' className='btn-primary' disabled={loading}>
                            {loading ? "Resetting..." : "Reset PIN"}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ResetPIN;
