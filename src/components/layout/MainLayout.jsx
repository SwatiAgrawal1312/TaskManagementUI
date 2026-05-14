import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

const MainLayout = () => {
  return (
    <div className='flex bg-[#f5f6ff]'>
      <Sidebar />

      <div className='flex-1 p-5'>
        <Navbar />

        <div className='mt-5'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default MainLayout