const Loading = () => {
  return (
    <div className='flex flex-col justify-center items-center min-h-screen bg-slate-50'>

      <div className='size-10 rounded-full border-4 border-slate-200 border-t-indigo-600 animate-spin' />

      <p className='mt-4 text-sm font-medium text-slate-600'>
        Loading...
      </p>

    </div>
  )
}

export default Loading