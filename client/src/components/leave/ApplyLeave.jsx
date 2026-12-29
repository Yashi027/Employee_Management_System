import { CalendarDays, FileTextIcon, Loader, Send, X } from 'lucide-react';
import React, { useState } from 'react'

const ApplyLeave = ({ open, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1)
    const mindate = tomorrow.toISOString().split('T')[0];

    const handleSubmit = (e) => {
        e.preventDefault();
    }
    if (!open)
        return null;
    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm' onClick={onClose}>
            <div className='relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in' onClick={(e) => e.stopPropagation()}>
                <div className='flex items-center justify-between p-6 pb-0'>
                    <div>
                        <h2 className='text-lg font-semibold text-slate-800'>Apply for Leave</h2>
                        <p className='text-sm text-slate-400 mt-0.5'>Submit your Leave Request for Approval</p>
                    </div>
                    <button className='p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600'>
                        <X className='h-5 w-5' />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className='p-6 space-y-5'>
                    <div>
                        <label className='flex items-center gap-2 text-sm font-medium text-slate-700 mb-2'>
                            <FileTextIcon className='h-4 w-4 text-slate-400' />
                            Leave Type
                        </label>
                        <select name="type" required>
                            <option value="SICK">Sick Leave</option>
                            <option value="CASUAL">Casual Leave</option>
                            <option value="ANNUAL">Annual Leave</option>
                        </select>
                    </div>
                    <div>
                        <label className='flex items-center gap-2 text-sm font-medium text-slate-700 mb-2'>
                            <CalendarDays className='h-4 w-4 text-slate-400' />
                            Duration
                        </label>
                        <div className='grid grid-cols-2 gap-4'>
                            <div>
                                <span className='block text-xs text-slate-400 mb-1'>
                                    From
                                </span>
                                <input type="date" name="startDate" min={mindate} required />
                            </div>
                            <div>
                                <span className='block text-xs text-slate-400 mb-1'>
                                    To
                                </span>
                                <input type="date" name="endDate" min={mindate} required />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className='flex items-center gap-2 text-sm font-medium text-slate-700 mb-2'>
                            Reason
                        </label>
                        <textarea name="reason" rows={3} className='resize-none' placeholder='Briefly describe why you need this leave...' required />
                    </div>
                    <div className='flex gap-3 pt-2'>
                        <button type='button' onClick={onClose} className='btn-secondary flex-1'>
                            Cancel
                        </button>
                        <button type='submit' disabled={loading} onClick={onClose} className='btn-primary flex items-center flex-1 justify-center gap-2'>
                            {loading ? <Loader className='h-4 w-4 animate-spin' /> : <Send className='h-4 w-4' />}
                            {loading ? "Submitting..." : "Submit"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ApplyLeave