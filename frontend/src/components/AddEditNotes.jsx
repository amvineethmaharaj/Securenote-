import React, { useState } from 'react';
import { MdClose } from 'react-icons/md';
import axiosInstance from '../utils/axiosInstance';
import DatePicker from "react-datepicker";
import { toast } from 'react-toastify';

const AddEditNotes = ({ type, noteData, onClose, getAllNotes }) => {
    const [title, setTitle] = useState(noteData?.title || '');
    const [content, setContent] = useState(noteData?.content || '');
    const [tags, setTags] = useState(noteData?.tags || []);
    const [pin, setPin] = useState('');
    const [reminder, setReminder] = useState(noteData?.reminder ? new Date(noteData.reminder) : null);
    const [enablePin, setEnablePin] = useState(false);
    const [isArchived, setIsArchived] = useState(noteData?.isArchived || false);
    const [error, setError] = useState(null);

    const addNewNote = async () => {
        try {
            const response = await axiosInstance.post('/notes', {
                title,
                content,
                tags,
                pin: enablePin ? pin : null,
                reminder,
                isArchived
            });

            if (response.data) {
                getAllNotes();
                onClose();
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            }
        }
    };

    const editNote = async () => {
        try {
            const response = await axiosInstance.put('/notes/' + noteData._id, {
                title,
                content,
                tags,
                pin: enablePin && pin ? pin : undefined,
                reminder,
                isArchived
            });

            if (response.data) {
                getAllNotes();
                onClose();
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            }
        }
    }

    const handleAddNote = () => {
        if (!title) {
            setError("Title is required");
            return;
        }
        if (!content) {
            setError("Content is required");
            return;
        }
        if (enablePin && pin.length < 4) {
            setError("PIN must be at least 4 digits");
            return;
        }

        setError("");

        if (type === 'edit') {
            editNote();
        } else {
            addNewNote();
        }
    };

    return (
        <div className='relative p-2'>
            <button
                className='w-10 h-10 rounded-xl flex items-center justify-center absolute -top-1 -right-1 hover:bg-rose-50 hover:text-rose-500 text-slate-400 transition-all duration-200'
                onClick={onClose}
            >
                <MdClose className='text-2xl' />
            </button>

            <div className='flex flex-col gap-2'>
                <label className='input-label'>Note Title</label>
                <input
                    type="text"
                    className='text-3xl font-bold text-slate-900 dark:text-white outline-none bg-transparent placeholder:text-slate-200'
                    placeholder='Title of your note...'
                    value={title}
                    onChange={({ target }) => setTitle(target.value)}
                />
            </div>

            <div className='flex flex-col gap-2 mt-6'>
                <label className='input-label'>Content</label>
                <textarea
                    className='text-base text-slate-600 dark:text-slate-300 outline-none bg-slate-50/50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 focus:border-primary/30 transition-all min-h-[200px] resize-none'
                    placeholder='What is on your mind?'
                    value={content}
                    onChange={({ target }) => setContent(target.value)}
                />
            </div>

            <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                    <label className='input-label'>Tags</label>
                    <input
                        type="text"
                        className='input-box'
                        placeholder='Work, Personal, Ideas...'
                        value={tags.join(', ')}
                        onChange={(e) => setTags(e.target.value.split(',').map(tag => tag.trim()))}
                    />
                </div>

                <div>
                    <label className='input-label'>Reminder</label>
                    <DatePicker
                        selected={reminder}
                        onChange={(date) => setReminder(date)}
                        showTimeSelect
                        dateFormat="Pp"
                        className="input-box"
                        placeholderText="Set a reminder date"
                    />
                </div>
            </div>

            <div className='mt-8 flex items-center gap-6 p-4 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800'>
                <label className='flex items-center gap-3 cursor-pointer group'>
                    <div className={`w-10 h-6 rounded-full p-1 transition-all duration-300 ${enablePin ? 'premium-gradient' : 'bg-slate-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 ${enablePin ? 'translate-x-4' : 'translate-x-0'}`}></div>
                    </div>
                    <input
                        type="checkbox"
                        className='hidden'
                        checked={enablePin}
                        onChange={() => setEnablePin(!enablePin)}
                    />
                    <span className='text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors'>
                        {type === 'edit' ? 'Update Security' : 'Secure with PIN'}
                    </span>
                </label>

                <label className='flex items-center gap-3 cursor-pointer group'>
                    <div className={`w-10 h-6 rounded-full p-1 transition-all duration-300 ${isArchived ? 'premium-gradient' : 'bg-slate-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 ${isArchived ? 'translate-x-4' : 'translate-x-0'}`}></div>
                    </div>
                    <input
                        type="checkbox"
                        className='hidden'
                        checked={isArchived}
                        onChange={() => setIsArchived(!isArchived)}
                    />
                    <span className='text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors'>
                        Archive Note
                    </span>
                </label>
            </div>

            {enablePin && (
                <div className='mt-4 animate-scale-in'>
                    <input
                        type="password"
                        className='input-box w-[200px] text-center tracking-[1em] font-bold text-lg'
                        placeholder='****'
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        maxLength={4}
                    />
                    <p className='text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-widest'>Enter 4-digit security PIN</p>
                </div>
            )}

            {error && <p className='text-rose-500 text-xs font-bold mt-4 animate-pulse'>{error}</p>}

            <button
                className='btn-primary mt-8 shadow-xl shadow-indigo-500/20 py-4 text-base'
                onClick={handleAddNote}
            >
                {type === 'edit' ? 'Update Note' : 'Create Secure Note'}
            </button>
        </div>
    );
};

export default AddEditNotes;
