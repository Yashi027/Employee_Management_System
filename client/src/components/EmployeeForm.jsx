import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'

const EmployeeForm = ({ initialData, onSuccess, onCancel }) => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const isEditMode = !!initialData;
    const handleSubmit = async (e) => {
        e.preventDefault()
    }
    return (
        <form onSubmit={handleSubmit} className='space-y-6 max-w-3xl animate-fade-in'>

            <div className='card p-5 sm:p-6'>
                <h3 className='font-medium mb-6 pb-4 border-b border-slate-100 '>Personal Information</h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>
                    <div>
                        <label className='block mb-2'>First Name</label>
                        <input type="text" name='firstName' defaultValue={initialData?.firstName} required />
                    </div>
                    <div>
                        <label className='block mb-2'>Last Name</label>
                        <input type="text" name='lastName' defaultValue={initialData?.lastName} required />
                    </div>
                    <div>
                        <label className='block mb-2'>Phone number</label>
                        <input type="text" name='phone' defaultValue={initialData?.phone} required />
                    </div>
                    <div>
                        <label className='block mb-2'>Join Date</label>
                        <input type="date" name='joinDate' defaultValue={initialData?.joinDate ? new Date(initialData.joinDate).toISOString().split("T")[0] : ""} required />
                    </div>
                    <div className='sm:col-span-2'>
                        <label className='block mb-2'>Bio</label>
                        <textarea type="text" name='bio' defaultValue={initialData?.bio} className='resize-none' rows={3} placeholder='Bio...' />
                    </div>
                </div>
            </div>
        </form>
    )
}

export default EmployeeForm