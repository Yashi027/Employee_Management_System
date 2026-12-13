import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEPARTMENTS } from '../assets/assets'
import { Loader2Icon } from 'lucide-react'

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

            <div className='card p-5 sm:p-6'>
                <h3 className='text-base font-medium text-slate-900 mb-6 pb-4 border-b border-slate-100'>Employment Details</h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>
                    <div>
                        <label className='block mb-2'>Department</label>
                        <select name="department" defaultValue={initialData?.department || ""}>
                            <option >Select Department</option>
                            {
                                DEPARTMENTS.map(dept => (
                                    <option key={dept} value={dept}>
                                        {dept}
                                    </option>
                                ))
                            }
                        </select>
                    </div>

                    <div>
                        <label className='block mb-2'>Position</label>
                        <input name='position' defaultValue={initialData?.position} required />
                    </div>
                    <div>
                        <label className='block mb-2'>Basic Salary</label>
                        <input name='basicSalary' type='number' min="0" step="0.01" defaultValue={initialData?.basicSalary || 0} required />
                    </div>
                    <div>
                        <label className='block mb-2'>Allowances</label>
                        <input name='allowances' type='number' min="0" step="0.01" defaultValue={initialData?.allowances || 0} required />
                    </div>
                    <div>
                        <label className='block mb-2'>Deductions</label>
                        <input name='deductions' type='number' min="0" step="0.01" defaultValue={initialData?.deductions || 0} required />
                    </div>
                    {
                        isEditMode && (
                            <div>
                                <label className='block mb-2'>Status</label>
                                <select name='employmentStatus' defaultValue={initialData?.employmentStatus || 0}>
                                    <option value="ACTIVE">Active</option>
                                    <option value="INACTIVE">Inactive</option>
                                </select>
                            </div>
                        )
                    }
                </div>
            </div>

            <div className='card p-5 sm:p-6'>
                <h3 className='text-base text-slate-900 font-medium mb-6 pb-4 border-b border-slate-100 '>Account Setup</h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>
                    <div className='sm:col-span-2'>
                        <label className='block mb-2'>Work Email</label>
                        <input type="email" name='email' defaultValue={initialData?.email} required />
                    </div>
                    {
                        !isEditMode && (
                            <div className='sm:col-span-2'>
                                <label className='block mb-2'>Temporary Password</label>
                                <input type="password" name='password' required />
                            </div>
                        )
                    }
                    {
                        isEditMode && (
                            <div className='sm:col-span-2'>
                                <label className='block mb-2'>Change Password</label>
                                <input type="password" name='password' placeholder='Leave blank to keep current' />
                            </div>
                        )
                    }
                    <div className='sm:col-span-2'>
                        <label className='block mb-2'>System Role</label>
                        <select name="role" defaultValue={initialData?.user?.role || "EMPLOYEE"}>
                            <option value="EMPLOYEE">Employee</option>
                            <option value="ADMIN">Admin</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className='flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2'>
                <button type="button" className='btn-secondary' onClick={() => (onCancel ? onCancel() : navigate(-1))}>
                    Cancel
                </button>
                <button type="submit" disabled={loading} className='btn-primary flex items-center justify-center'>
                    {loading &&
                        <Loader2Icon className='h-4 w-4 mr-2 animate-spin' />}
                    {isEditMode ? "Update Employee" : "Create Employee"}
                </button>
            </div>
        </form>
    )
}

export default EmployeeForm