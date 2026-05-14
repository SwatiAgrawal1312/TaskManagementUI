import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {
  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-[#f5f6ff] px-4'>
      <div className='w-full max-w-md bg-white rounded-2xl shadow-lg p-8'>
        <h1 className='text-3xl font-bold text-center text-purple-600 mb-2'>
          Create Account
        </h1>

        <p className='text-center text-gray-500 mb-6'>
          Signup to continue
        </p>

        <form onSubmit={handleSignup} className='space-y-5'>
          <div>
            <label className='block mb-2 text-sm font-medium'>Name</label>
            <input
              type='text'
              placeholder='Enter name'
              className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500'
            />
          </div>
          <div>
            <label className='block mb-2 text-sm font-medium'>Email</label>
            <input
              type='email'
              placeholder='Enter email'
              className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500'
            />
          </div>

          <div>
            <label className='block mb-2 text-sm font-medium'>Password</label>
            <input
              type='password'
              placeholder='Enter password'
              className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500'
            />
          </div>

          <button className='w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold'>
            Signup
          </button>
        </form>

        <p className='text-center text-sm mt-6'>
          Already have an account?{' '}
          <Link to='/' className='text-purple-600 font-semibold'>
            Login
          </Link>
        </p>
      </div>
    </div>
     )
}

export default Signup