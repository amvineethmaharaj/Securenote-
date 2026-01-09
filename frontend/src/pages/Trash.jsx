import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import axiosInstance from '../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { MdRestore, MdDeleteForever } from 'react-icons/md';

const Trash = () => {
    const [trashNotes, setTrashNotes] = useState([]);
    const [userInfo, setUserInfo] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (userInfo) {
            setUserInfo(userInfo);
            getTrashNotes();
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const getTrashNotes = async () => {
        try {
            const response = await axiosInstance.get('/notes/trash');
            if (response.data) {
                setTrashNotes(response.data);
            }
        } catch (error) {
            console.log("An unexpected error occurred. Please try again.");
        }
    };

    const restoreNote = async (id) => {
        try {
            await axiosInstance.put(`/notes/restore/${id}`);
            getTrashNotes();
        } catch (error) {
            console.log("Failed to restore note");
        }
    };

    const deleteForever = async (id) => {
        if (window.confirm("Are you sure you want to permanently delete this note?")) {
            try {
                await axiosInstance.delete(`/notes/permanent/${id}`);
                getTrashNotes();
            } catch (error) {
                console.log("Failed to delete note");
            }
        }
    };

    return (
        <>
            <Navbar userInfo={userInfo} />
            <div className='container mx-auto px-4 md:px-8 mt-10'>
                <div className='mb-8'>
                    <h2 className='text-3xl font-bold text-[var(--text-primary)] tracking-wide drop-shadow-sm flex items-center gap-3'>
                        <MdDeleteForever className='opacity-80' /> Trash
                    </h2>
                    <p className='text-[var(--text-secondary)] mt-1 font-light'>Notes are permanently deleted after 7 days.</p>
                </div>

                {trashNotes.length === 0 ? (
                    <div className='flex flex-col items-center justify-center mt-32 text-center opacity-60'>
                        <MdDeleteForever className='text-6xl text-[var(--text-secondary)] mb-4' />
                        <p className='text-lg font-medium text-[var(--text-primary)]'>Trash is empty</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in'>
                        {trashNotes.map((note) => (
                            <div key={note._id} className='bg-red-50/50 dark:bg-red-900/10 backdrop-blur-md rounded-xl p-5 border border-red-200/50 dark:border-red-500/20 hover:shadow-lg transition-all duration-300 group relative'>
                                <div className='flex items-center justify-between'>
                                    <h6 className='text-base font-semibold text-[var(--text-primary)] decoration-2 decoration-red-400/50 line-through'>{note.title}</h6>
                                    <span className='text-xs text-[var(--text-secondary)] font-mono'>{new Date(note.deletedAt).toLocaleDateString()}</span>
                                </div>
                                <p className='text-sm text-[var(--text-secondary)] mt-3 line-clamp-3 leading-relaxed opacity-70'>{note.content}</p>

                                <div className='flex items-center justify-end gap-3 mt-5 pt-3 border-t border-[var(--border-color)] opacity-60 group-hover:opacity-100 transition-opacity'>
                                    <button
                                        className='p-2 rounded-full hover:bg-green-500/20 text-green-600 transition-colors'
                                        onClick={() => restoreNote(note._id)}
                                        title="Restore"
                                    >
                                        <MdRestore className='text-xl' />
                                    </button>
                                    <button
                                        className='p-2 rounded-full hover:bg-red-500/20 text-red-600 transition-colors'
                                        onClick={() => deleteForever(note._id)}
                                        title="Delete Permanently"
                                    >
                                        <MdDeleteForever className='text-xl' />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default Trash;
