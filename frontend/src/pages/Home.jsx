import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import { MdAdd } from 'react-icons/md';
import AddEditNotes from '../components/AddEditNotes';
import UnlockNoteModal from '../components/UnlockNoteModal';
import Modal from 'react-modal';
import axiosInstance from '../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [openAddEditModal, setOpenAddEditModal] = useState({
        isShown: false,
        type: 'add',
        data: null,
    });

    const [openUnlockModal, setOpenUnlockModal] = useState({
        isShown: false,
        noteId: null,
    });

    const [allNotes, setAllNotes] = useState([]);
    const [userInfo, setUserInfo] = useState(null);
    const [isSearch, setIsSearch] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (userInfo) {
            setUserInfo(userInfo);
            getAllNotes();
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const getAllNotes = async (query = '') => {
        try {
            const url = query ? `/notes?query=${query}` : '/notes';
            const response = await axiosInstance.get(url);
            if (response.data) {
                setAllNotes(response.data);
            }
        } catch (error) {
            console.log("An unexpected error occurred. Please try again.");
        }
    };

    const onSearchNote = async (query) => {
        try {
            setIsSearch(true);
            getAllNotes(query);
        } catch (error) {
            console.log(error);
        }
    };

    const handleClearSearch = () => {
        setIsSearch(false);
        getAllNotes();
    };

    const handleEdit = (noteDetails) => {
        if (noteDetails.isProtected) {
            setOpenUnlockModal({ isShown: true, noteId: noteDetails._id });
            return;
        }
        setOpenAddEditModal({ isShown: true, data: noteDetails, type: 'edit' });
    };

    const handleUnlockSuccess = (unlockedNote) => {
        setOpenAddEditModal({ isShown: true, data: unlockedNote, type: 'edit' });
    };

    const deleteNote = async (data) => {
        try {
            await axiosInstance.delete(`/notes/${data._id}`);
            getAllNotes();
        } catch (error) {
            console.log("An unexpected error occurred. Please try again.");
        }
    }

    return (
        <>
            <Navbar
                userInfo={userInfo}
                onSearchNote={onSearchNote}
                handleClearSearch={handleClearSearch}
            />

            <div className='container mx-auto px-4 md:px-8 mt-10'>
                {/* Welcome Banner */}
                <div className='mb-8 text-[var(--text-primary)]'>
                    <h1 className='text-3xl font-bold tracking-wide drop-shadow-sm'>
                        Hello, {userInfo?.name?.split(' ')[0] || 'User'}! 👋
                    </h1>
                    <p className='text-[var(--text-secondary)] mt-1 font-light'>Here are your secure notes.</p>
                </div>

                {allNotes.length > 0 ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in'>
                        {allNotes.map((note) => (
                            <NoteCard
                                key={note._id}
                                title={note.title}
                                date={note.createdOn}
                                content={note.isProtected ? "Locked Note" : note.content}
                                tags={note.tags}
                                isPinned={note.isPinned}
                                isProtected={note.isProtected}
                                onEdit={() => handleEdit(note)}
                                onDelete={() => deleteNote(note)}
                                onPinNote={() => { }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className='flex flex-col items-center justify-center mt-32 text-center animate-scale-in'>
                        <div className='w-24 h-24 premium-gradient rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/20 mb-6 rotate-3 hover:rotate-0 transition-transform duration-500'>
                            <MdAdd className='text-5xl text-white' />
                        </div>
                        <h3 className='text-2xl font-bold text-slate-800 dark:text-white'>No notes yet!</h3>
                        <p className='text-slate-500 dark:text-slate-400 mt-2 max-w-xs font-medium'>Start your journey by creating your first secure note. It takes less than a minute.</p>
                        <button
                            onClick={() => setOpenAddEditModal({ isShown: true, type: 'add', data: null })}
                            className='mt-8 flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all'
                        >
                            Create a note <MdAdd className='text-xl' />
                        </button>
                    </div>
                )}
            </div >

            <button
                className='w-16 h-16 flex items-center justify-center rounded-2xl premium-gradient absolute right-10 bottom-10 z-50 shadow-2xl shadow-indigo-500/40 hover:scale-110 active:scale-95 transition-all outline-none border border-white/20'
                onClick={() => setOpenAddEditModal({ isShown: true, type: 'add', data: null })}
            >
                <MdAdd className='text-[32px] text-white' />
            </button>

            <Modal
                isOpen={openAddEditModal.isShown}
                onRequestClose={() => { }}
                style={{
                    overlay: { backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)' },
                }}
                contentLabel=""
                className="w-[90%] md:w-[600px] max-h-[90vh] glass-effect rounded-3xl mx-auto mt-14 p-8 overflow-y-auto ring-1 ring-white/20 shadow-2xl focus:outline-none animate-scale-in"
                ariaHideApp={false}
            >
                <AddEditNotes
                    type={openAddEditModal.type}
                    noteData={openAddEditModal.data}
                    onClose={() => setOpenAddEditModal({ isShown: false, type: 'add', data: null })}
                    getAllNotes={getAllNotes}
                />
            </Modal>

            <UnlockNoteModal
                isShown={openUnlockModal.isShown}
                noteId={openUnlockModal.noteId}
                onClose={() => setOpenUnlockModal({ isShown: false, noteId: null })}
                onUnlock={handleUnlockSuccess}
            />
        </>
    );
};

export default Home;
