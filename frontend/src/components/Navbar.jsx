import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { FaMagnifyingGlass } from 'react-icons/fa6';
import { IoMdClose } from 'react-icons/io';

const Navbar = ({ userInfo, onSearchNote, handleClearSearch }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const onLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const handleSearch = () => {
        if (searchQuery) {
            onSearchNote(searchQuery);
        }
    };

    const onClearSearch = () => {
        setSearchQuery("");
        handleClearSearch();
    }

    const getInitials = (name) => {
        if (!name) return "";
        const parts = name.split(" ");
        let initials = "";
        for (let i = 0; i < Math.min(parts.length, 2); i++) {
            initials += parts[i][0];
        }
        return initials.toUpperCase();
    }

    return (
        <div className='glass-effect flex items-center justify-between px-8 py-4 sticky top-0 z-50 transition-all duration-300 mx-4 mt-4 rounded-2xl'>
            <div className='flex items-center gap-2 cursor-pointer' onClick={() => navigate('/')}>
                <img src="/C:/Users/Admin/.gemini/antigravity/brain/811941a0-e75e-45f2-bc1c-c81d85adb3d1/app_logo_1767949545143.png" alt="Logo" className='w-10 h-10 object-contain hover:scale-110 transition-transform' />
                <h2 className='text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hidden md:block'>SecureNotes</h2>
            </div>

            {userInfo && (
                <div className='w-[40%] flex items-center bg-white/40 dark:bg-slate-800/40 px-4 rounded-xl border border-white/20 shadow-sm focus-within:shadow-md focus-within:bg-white/60 transition-all duration-300'>
                    <FaMagnifyingGlass
                        className='text-slate-400 mr-3'
                    />
                    <input
                        type="text"
                        placeholder='Search your notes...'
                        className='w-full text-sm bg-transparent py-3 outline-none placeholder:text-slate-400'
                        value={searchQuery}
                        onChange={({ target }) => setSearchQuery(target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleSearch();
                            }
                        }}
                    />

                    {searchQuery && (
                        <IoMdClose
                            className='text-xl text-slate-400 cursor-pointer hover:text-red-500 transition-colors'
                            onClick={onClearSearch}
                        />
                    )}
                </div>
            )}

            {userInfo ? (
                <div className='flex items-center gap-6'>

                    <div className='flex gap-4 text-sm font-medium text-slate-700'>
                        <button onClick={() => navigate('/trash')} className='hover:text-primary'>Trash</button>
                        <button onClick={() => navigate('/history')} className='hover:text-primary'>History</button>
                    </div>

                    <div className='relative group'>
                        <div className='flex items-center gap-3 cursor-pointer p-1 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 rounded-lg transition-colors'>
                            <div className='w-9 h-9 flex items-center justify-center rounded-full text-primary font-bold bg-primary/10 border border-primary/20 shadow-sm'>
                                {getInitials(userInfo.name)}
                            </div>
                            <div className='hidden sm:block'>
                                <p className='text-sm font-semibold text-[var(--text-primary)] leading-none'>{userInfo.name}</p>
                                <p className='text-[10px] text-slate-500 font-medium mt-1 uppercase tracking-wider'>Account Info</p>
                            </div>
                        </div>

                        {/* Dropdown Menu */}
                        <div className='absolute right-0 top-full mt-2 w-56 glass-effect border border-[var(--border-color)] rounded-xl shadow-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-[100]'>
                            <div className='p-4 border-b border-[var(--border-color)] bg-slate-50/50 dark:bg-slate-800/50'>
                                <p className='text-xs font-semibold text-slate-400 mb-1'>SIGNED IN AS</p>
                                <p className='text-sm font-bold text-[var(--text-primary)] truncate'>{userInfo.name}</p>
                                <p className='text-[11px] text-slate-500 truncate mt-0.5'>{userInfo.email}</p>
                            </div>
                            <div className='p-2'>
                                <button
                                    onClick={() => navigate('/settings')}
                                    className='w-full text-left px-3 py-2 text-sm text-[var(--text-primary)] hover:bg-primary/10 hover:text-primary rounded-lg transition-colors flex items-center gap-2'
                                >
                                    Settings
                                </button>
                                <button
                                    onClick={onLogout}
                                    className='w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-2'
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <></>
            )}
        </div>
    );
};

export default Navbar;
