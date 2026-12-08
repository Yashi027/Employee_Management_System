import LoginLeftSide from '../components/LoginLeftSide'
import { ArrowRight, ShieldIcon, User2Icon } from 'lucide-react'
import { Link } from 'react-router-dom'

const Login = () => {

  const portalOptions = [
    {
      to: '/login/admin',
      title: "Admin Portal",
      description: "Manage employees, departments, payroll and system configurations.",
      icon: ShieldIcon
    },
    {
      to: '/login/employee',
      title: "Employee Portal",
      description: "View your profile, track attendance, request time off and access payslips",
      icon: User2Icon
    }
  ]
  return (
    <div className='min-h-screen flex flex-col md:flex-row'>
      <LoginLeftSide />

      <div className='w-full flex flex-col md:w-1/2 items-center justify-center p-6 sm:p-12 lg:p-16 relative overflow-y-auto min-h-screen'>
        <div className='w-full max-w-md animate-fade-in relative z-10'>

          <div className='mb-10 text-center md:text-left'>
            <h2 className='text-3xl font-medium text-slate-900 tracking-tight mb-3'>Welcome Back</h2>
            <p className='text-slate-500'>Select your portal to securely access the system</p>
          </div>

          <div className='space-y-4'>
            {portalOptions.map((portal) => {
              const Icon = portal.icon

              return (
                <Link
                  key={portal.to}
                  to={portal.to}
                  className='group flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-lg p-5 sm:p-6 transition-all duration-300 hover:border-indigo-400 hover:bg-indigo-50'>
                  <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600'>
                    <Icon className='h-5 w-5' />
                  </div>
                  <div className='relative z-10 flex flex-1 items-center justify-between gap-4 sm:gap-5'>
                    <div>
                      <h3 className='text-lg text-slate-800 group-hover:text-indigo-600 mb-1 transition-colors'>{portal.title}</h3>
                    </div>
                    <ArrowRight className='h-4 w-4 shrink-0 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all duration-300' />
                  </div>
                </Link>
              )
            })}
          </div>

          <div className='mt-12 text-center text-sm md:text-left text-slate-400'>
            <p>© {new Date().getFullYear()} Yashi. All Rights reserved.</p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login