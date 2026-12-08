const LoginLeftSide = () => {
  return (
    <div className='hidden md:flex w-1/2 bg-indigo-950 relative overflow-hidden border-r border-slate-200'>
      <div className='absolute -top-30 -left-30 h-72 w-72 bg-indigo-500/20 rounded-full blur-3xl '>
      </div>

      <div className='relative z-10 flex flex-col items-start justify-center p-12 lg:p-20 h-full w-full'>
        <h1 className='text-4xl lg:text-5xl font-medium text-white mb-6 leading-tight tracking-tight'>Employee <br />Management System</h1>
        <p className='text-white/80'>Streamline your workforce operations, track attendance, manage payrolls and empower your team securely. </p>
      </div>
    </div>
  )
}

export default LoginLeftSide