import { useDispatch, useSelector } from 'react-redux'
import { clearViewed, removeViewed } from '../redux/features/viewedSlice'
import MovieCard from '../components/MovieCard'

const ViewedPage = () => {
  const dispatch = useDispatch()
  const viewed = useSelector(state => state.viewed.items)

  return (
    <section className='font-montserrat p-10'>
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-[#ffe400] text-2xl font-bold'>
          Viewed Movies ({viewed.length})
        </h2>
        {viewed.length > 0 && (
          <button
            onClick={() => dispatch(clearViewed())}
            className='bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm'
          >
            Clear All
          </button>
        )}
      </div>

      {viewed.length === 0 ? (
        <p className='text-gray-400 text-center mt-20 text-lg'>
          No movies viewed yet. Click any movie card to mark it as viewed!
        </p>
      ) : (
        <div className='grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-8 justify-items-center'>
          {viewed.map(item => (
            <MovieCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ViewedPage