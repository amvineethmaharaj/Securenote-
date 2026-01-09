import React from 'react';
import { MdOutlinePushPin, MdCreate, MdDelete } from 'react-icons/md';

const NoteCard = ({
    title,
    date,
    content,
    tags,
    isPinned,
    isProtected,
    onEdit,
    onDelete,
    onPinNote
}) => {
    return (
        <div className='glass-effect glass-effect-hover rounded-2xl p-5 relative overflow-hidden group animate-fade-in-up'>
            {/* Gradient accent corner */}
            <div className="absolute top-0 right-0 w-24 h-24 premium-gradient opacity-10 blur-2xl -mr-10 -mt-10 group-hover:opacity-20 transition-opacity"></div>

            <div className='flex items-start justify-between mb-4'>
                <div className='flex-1'>
                    <h6 className='text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight mb-1'>{title}</h6>
                    <span className='text-[10px] uppercase tracking-wider text-slate-400 font-semibold'>
                        {new Date(date).toLocaleDateString()}
                    </span>
                </div>
                {isProtected ? (
                    <div className='bg-indigo-50 dark:bg-indigo-900/30 p-1.5 rounded-lg border border-indigo-100 dark:border-indigo-800/50'>
                        <span className='text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-tighter'>Protected</span>
                    </div>
                ) : (
                    <MdOutlinePushPin
                        className={`text-2xl cursor-pointer transition-all duration-300 ${isPinned ? 'text-indigo-600 scale-110' : 'text-slate-200 hover:text-slate-400'}`}
                        onClick={onPinNote}
                    />
                )}
            </div>

            <p className='text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium line-clamp-3'>
                {content}
            </p>

            <div className='flex items-center justify-between mt-auto'>
                <div className='flex flex-wrap gap-1.5'>
                    {tags.map((item, index) => (
                        <span key={index} className='text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700'>
                            {item}
                        </span>
                    ))}
                </div>
                <div className='flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0'>
                    <button
                        onClick={onEdit}
                        className='p-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-slate-400 hover:text-emerald-600 transition-all'
                    >
                        <MdCreate className='text-lg' />
                    </button>
                    <button
                        onClick={onDelete}
                        className='p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/30 text-slate-400 hover:text-rose-600 transition-all'
                    >
                        <MdDelete className='text-lg' />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoteCard;
