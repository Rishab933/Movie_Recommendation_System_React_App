const SkeletonCard = () => {
  return (
    <div className='w-full max-w-55 bg-[#1a1a1a] rounded-xl overflow-hidden border border-gray-800 animate-pulse'>
      <div className='h-75 bg-gray-800' />
      <div className='p-3 flex flex-col gap-3'>
        <div className='h-4 bg-gray-700 rounded w-3/4' />
        <div className='h-3 bg-gray-700 rounded w-1/2' />
        <div className='h-3 bg-gray-700 rounded w-full' />
        <div className='h-3 bg-gray-700 rounded w-2/3' />
      </div>
    </div>
  )
}

export default SkeletonCard