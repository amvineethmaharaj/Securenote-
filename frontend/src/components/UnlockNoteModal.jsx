import React, { useState } from 'react';
import { MdClose } from 'react-icons/md';
import axiosInstance from '../utils/axiosInstance';
import Modal from 'react-modal';

const UnlockNoteModal = ({ isShown, noteId, onClose, onUnlock }) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    const handleUnlock = async () => {
        try {
            const response = await axiosInstance.post(`/notes/unlock/${noteId}`, { pin });
            if (response.data) {
                onUnlock(response.data);
                onClose();
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError("Unexpected error occurred");
            }
        }
    };

    return (
        <Modal
            isOpen={isShown}
            onRequestClose={onClose}
            contentLabel="Unlock Note"
            className="w-[30%] bg-white rounded-md mx-auto mt-20 p-5 shadow-xl ring ring-slate-200 outline-none"
            ariaHideApp={false}
            style={{ overlay: { backgroundColor: 'rgba(0,0,0,0.5)' } }}
        >
            <div className='relative'>
                <button
                    className='w-8 h-8 rounded-full flex items-center justify-center absolute -top-3 -right-3 hover:bg-slate-50'
                    onClick={onClose}
                >
                    <MdClose className='text-lg text-slate-400' />
                </button>

                <h2 className='text-lg font-medium mb-4'>Unlock Note</h2>
                <div className='flex flex-col gap-3'>
                    <input
                        type="password"
                        placeholder='Enter PIN'
                        className='input-box'
                        value={pin}
                        onChange={(e) => { setPin(e.target.value); setError(''); }}
                        maxLength={4}
                    />

                    {error && <p className='text-red-500 text-xs'>{error}</p>}

                    <button className='btn-primary' onClick={handleUnlock}>Unlock</button>

                    <button
                        className='text-xs text-primary underline mt-2 self-center hover:text-blue-600 transition-colors'
                        onClick={async () => {
                            try {
                                const response = await axiosInstance.post(`/notes/forgot-pin/${noteId}`);
                                setError(response.data.message);
                            } catch (err) {
                                setError(err.response?.data?.message || "Failed to send reset link");
                            }
                        }}
                    >
                        Forgot PIN?
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default UnlockNoteModal;
