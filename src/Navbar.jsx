
import { useState } from 'react';
import { Link } from 'react-router-dom';
function Navbar() {

  return (
    <nav className="bg-gray-800 px-2 py-5 text-white     w-full  ">
        <div  className='ml-10 flex gap-5'>
                  <img src="https://cdn-icons-png.flaticon.com/512/4471/4471883.png"  className='w-15' alt="" srcset="" />
      <h2  className='text-3xl font-bold  text-gray-200   mt-2 '>  Gym  fitness </h2>
        </div>
      <ul className='flex items-center justify-center gap-5  max-md:gap-2 font-semibold max-md:mt-4'>
        <Link  to='/'  className='border-2 border-rounded-lg  hover:text-black hover:bg-white  hover:shadow-lg hover:shadow-blue-500 px-2 py-1 rounded-lg  max-md:text-[6px]   max-md:py-1 max-md:font-bold'>Home</Link>
<<<<<<< HEAD
        <Link   to='/record'  className='border-2  px-2 py-1 hover:text-black hover:bg-white  hover:shadow-lg hover:shadow-blue-500 rounded-lg max-md:text-[6px]  max-md:flex max-md:gap-1   max-md:py-1 max-md:font-bold'> <span> 👥 Members </span> </Link>
        <Link  to='/Form'  className=' border-2      px-2 py-1 rounded-lg   hover:text-black hover:bg-white  hover:shadow-lg hover:shadow-blue-500  max-md:text-[6px]  max-md:flex max-md:gap-1   max-md:py-1    max-md:font-bold'><span> 👨🏻‍💼</span> <span> New+</span></Link>
=======
        <Link   to='/record'  className='border-2  px-2 py-1 hover:text-black hover:bg-white  hover:shadow-lg hover:shadow-blue-500 rounded-lg max-md:text-[6px]  max-md:flex max-md:gap-1   max-md:py-1 max-md:font-bold'> <span> 👥 Members </span></Link>
        <Link  to='/Form'  className=' border-2      px-2 py-1 rounded-lg   hover:text-black hover:bg-white  hover:shadow-lg hover:shadow-blue-500  max-md:text-[6px]  max-md:flex max-md:gap-1   max-md:py-1    max-md:font-bold'><span> 👨🏻‍💼 </span> <span> New+</span></Link>
>>>>>>> 6bc9ff6dd0b6f3ae7fb86effe8fcd866d1c70397
        <Link   className='px-2 py-1  border-2 rounded-lg    hover:text-black hover:bg-white  hover:shadow-lg hover:shadow-blue-500   max-md:py-1   max-md:text-[6px] max-md:font-bold'  to='/Trainerdetail'>Trainers</Link>
        <Link   className='px-2 py-1  border-2 rounded-lg   hover:text-black hover:bg-white  hover:shadow-lg hover:shadow-blue-500   max-md:py-1 max-md:font-bold   max-md:text-[6px]'  to='/Contact'>📞 Contact</Link>
      </ul>

    </nav>
  );
}

export default Navbar;
