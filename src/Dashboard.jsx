import { useContext } from 'react';
import { Link } from 'react-router-dom'
import { contextapi } from './List';
function Dashboard() {
  const { users, t, totalamount, notdesposit, Zoomid, setZoomid, c } = useContext(contextapi)
  const memberpercent = (users.length / 100) * 100
  const amountpercent = users.length === 0 ? 0 : (t / totalamount) * 100
  const m = notdesposit.reduce((total, item) => {
    return total + Number(item.fees)
  }, 0)


  console.log(notdesposit);


  const notdepositpercent = users.length === 0 ? 0 : (m / totalamount) * 100

  return <>
    <div className='grid grid-cols-3 mt-13 gap-4 max-[1100px]:grid-cols-1  max-md:grid-cols-1 '>
      <div >
        <div className="flex items-center justify-center  ">
          <div className="w-75 bg-blue-400  px-4 py-5 rounded-lg m-1  shadow-lg shadow-blue-400 ">
            <h1 className="text-center font-bold bg-yellow-500 px-2 py-2 mx-2 my-2">Total  Members</h1>
            <div className="bg-gray-300   rounded-full   h-3   ">
              <div className="bg-green-500  text-center  h-3 " style={{ width: `${memberpercent}%` }}>
              </div>
              <h2 className="font-bold">{memberpercent}%</h2>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center  ">
          <div className="w-75 bg-gray-500  px-4 py-5 rounded-lg  m-1  shadow-lg shadow-gray-500">
            <h1 className="text-center font-bold bg-yellow-500 px-2 py-2 mx-2 my-2">Total fees Submit</h1>
            <div className="bg-gray-300   rounded-full   h-3">
              <div className="bg-green-500  text-center rounded-full h-3" style={{ width: `${amountpercent}%` }}>
              </div>
              <h2 className="font-bold">{Math.round(amountpercent)}%</h2>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-75 bg-red-500  px-4 py-6 rounded-lg m-1 shadow-lg shadow-red-500">
            <h1 className="text-center font-bold bg-yellow-500 px-2 py-2 mx-2 my-2 ">fees not submit</h1>
            <div className="bg-gray-300   rounded-full   h-3 ">
              <div className="bg-green-500  text-center  rounded-full  h-3 " style={{ width: `${Math.round(notdepositpercent)}%` }}>
              </div>
              <h2 className="font-bold">{notdepositpercent}%</h2>
            </div>
          </div>
        </div>
      </div>
      <div  >
        <div className='flex items-center justify-center   mx-2 my-2'>
          <button className='font-bold bg-blue-400 rounded-lg shadow-lg shadow-blue-500  text-white px-2 py-2'>fees  Not Deposit Record</button>
        </div>
        {notdesposit.length === 0 ? <div   className='bg-red-100 h-60  shadow-lg  rounded-lg mx-2 my-2'>
          <div  className='flex items-center justify-center'>
            <div>
                    <h1 className='font-semibold flex items-center justify-center mt-10   mx-2 my-2'>empty</h1>
            <img src="https://cdn-icons-png.flaticon.com/512/9841/9841553.png"  className='w-25' alt="" srcset="" />
            </div>
          </div>
        </div> : <div  className='flex items-center justify-center' >
          <table className='bg-gray-700  text-gray-200  text-sm  rounded-lg max-md:text-[10px] max-md:mx-2 '>
            <thead>
              <tr>
                <th className="border-1 px-1 py-1 max-md:py-0">Date</th>
                <th className="border-1 px-1 py-1 max-md:py-0">Sno.</th>
                <th className="border-1 px-1 py-1 max-md:py-0">profile</th>
                <th className="border-1  px-1 py-1 max-md:py-0">Name</th>
                <th className="border-1  px-1 py-1 max-md:py-0">Mobile no.</th>
                <th className="border-1 px-1 py-1  max-md:py-0">Address</th>
                <th className="border-1 px-1 py-1   max-md:py-0">fees</th>
              </tr>
            </thead>
            <tbody>
              {notdesposit.map((item, index) => {
                return <tr>
                  <td className='border-1 px-2 py-2 font-semibold max-md:py-0'>{item.Date}</td>
                  <td className='border-1 px-2 py-2  font-semibold  max-md:py-0'>{index + 1}</td>
                  <td className="border-1 px-2 py-2   relative  ">
                    <img src={item.userimg} onClick={() => {
                      Zoomid === item.id ? setZoomid(null) : setZoomid(item.id)
                    }} className={Zoomid === item.id ? 'absolute top-0 border-1 z-50   w-45 h-22 max-md:w-15 max-md:h-11  rounded-xl' : ' w-10 h-9 max-md:h-5 max-md:w-5    rounded-4xl'} alt="" />
                  </td>
                  <td className="border-1 px-2 py-2  font-semibold  max-md:py-0 ">{item.Name}</td>
                  <td className="border-1 px-2 py-2 font-semibold  max-md:py-0">{item.phone}</td>
                  <td className="border-1 px-2 py-2  font-semibold max-md:py-0">{item.address}</td>
                  <td className="border-1 px-2 py-2  font-semibold  max-md:py-0">{item.fees}</td>
                </tr>

              })}
            </tbody>
          </table>
        </div>}

      </div>
      <div  >
        <div className='flex items-center justify-center   mx-2 my-2'>
          <button className='font-bold bg-blue-400 rounded-lg shadow-lg shadow-blue-500  text-white px-2 py-2'> Deposit Record</button>
        </div>
        {c.length === 0 ? <div   className='bg-red-100 h-60    shadow-lg  rounded-lg mx-2 my-2'>
          <div   className='flex items-center justify-center'>
            <div>
                <h1 className='font-semibold flex items-center justify-center   mt-10  mx-2 my-2'>empty</h1>
            <img src="https://cdn-icons-png.flaticon.com/512/9841/9841553.png"  className='w-25' alt="" srcset="" />
            </div>
          </div>
        </div>  : <div className='flex items-center justify-center' >
          <table className='bg-gray-700 shadow-lg shadow-gray-500  text-gray-200  rounded-lg  text-sm max-md:text-[11px] '>
            <thead>
              <tr>
                <th className="border-1 px-1 py-1 max-md:py-0">Date</th>
                <th className="border-1 px-1 py-1 max-md:py-0">Sno.</th>
                <th className="border-1 px-1 py-1 max-md:py-0">profile</th>
                <th className="border-1  px-1 py-1 max-md:py-0">Name</th>
                <th className="border-1  px-1 py-1 max-md:py-0">Mobile no.</th>
                <th className="border-1 px-1 py-1  max-md:py-0">Address</th>
                <th className="border-1 px-1 py-1   max-md:py-0">fees</th>
              </tr>
            </thead>
            <tbody>
              {c.map((item, index) => {
                return <tr>
                  <td className='border-1 px-2 py-2 font-semibold max-md:py-0'>{item.Date}</td>
                  <td className='border-1 px-2 py-2  font-semibold  max-md:py-0'>{index + 1}</td>
                  <td className="border-1 px-2 py-2   relative  ">
                    <img src={item.userimg} onClick={() => {
                      Zoomid === item.id ? setZoomid(null) : setZoomid(item.id)
                    }} className={Zoomid === item.id ? 'absolute top-0 border-1 z-50   w-45 h-22 max-md:w-15 max-md:h-11  rounded-xl' : ' w-10 h-9 max-md:h-5 max-md:w-5    rounded-4xl'} alt="" />
                  </td>
                  <td className="border-1 px-2 py-2  font-semibold  max-md:py-0 ">{item.Name}</td>
                  <td className="border-1 px-2 py-2 font-semibold  max-md:py-0">{item.phone}</td>
                  <td className="border-1 px-2 py-2  font-semibold max-md:py-0">{item.address}</td>
                  <td className="border-1 px-2 py-2  font-semibold  max-md:py-0">{item.fees}</td>
                </tr>

              })}
            </tbody>
          </table>
        </div>}

      </div>

    </div>
  </>
}

export default Dashboard;