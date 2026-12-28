import { useContext, useState } from "react"
import { contextapi } from "./List"
import { Link } from "react-router-dom"
function Record(){
    const {t,users,c,checkboxtoggle,Checkbox,deleteitem,Zoomid,setZoomid}=useContext(contextapi)  
            const [search,setsearch]=useState('')
            let m;
            if(search){
            m= users.filter((item)=>{
                if(item.Name.includes(search)){
                  return  item
                }
              })
              console.log(m);
              
            }else{
              m=users
            }
return <>
    <div className="mt-5  max-[1100px]:mb-5 ">
      <Link to='/' className="ml-30  bg-blue-500 rounded-lg px-2 py-2 text-white   max-md:ml-0 max-md:text-[8px]   font-bold">Back to home</Link>
    </div>
    {users.length === 0 ? <div className="flex items-center justify-center">
      <h1  className="font-bold">empty</h1>
    </div> : <div>
      <input type="text" onChange={(e)=>{
        setsearch(e.target.value)
      }} placeholder="Search by name        🔍︎"  className="bg-blue-200 px-1 py-1 border-1 border-blue-300  absolute left-133  max-md:w-45  max-[1100px]:left-80   max-md:h-8   max-md:left-28    rounded-lg top-36" name="" id="" />
    <div className="flex items-center justify-center  ">
      <table className="border-1  rounded-lg shadow-lg   shadow-blue-500   font-semibold  max-md:text-[6px]  bg-gray-800 text-gray-200  ">
        <thead  >
          <tr>
           <th className="border-1 px-2 py-2 max-md:py-0">Date</th>
            <th className="border-1 px-2 py-2 max-md:py-0">Sno.</th>
            <th className="border-1 px-2 py-2 max-md:py-0">profile</th>
            <th className="border-1  px-2 py-2 max-md:py-0">Name</th>
            <th className="border-1  px-2 py-2 max-md:py-0">Mobile no.</th>
            <th className="border-1 px-2 py-2  max-md:py-0">Address</th>
            <th className="border-1 px-2 py-2   max-md:py-0">fees</th>
            <th className="border-1  px-2 py-2  max-md:py-0">Action</th>
            <th className="border-1 px-2 py-2  max-md:py-0">fees Submit/not</th>
          </tr>
        </thead>
        <tbody >
          {m.map((item, index) => {
            return <tr   className={Checkbox.includes(item.id)?'bg-green-700':'bg-black text-white'}>
             <td className="border-1 px-2 py-2  max-md:py-0  ">{item.Date}</td>
              <td className="border-1 px-2 py-2 max-md:py-0 ">{index + 1}</td>
              <td className="border-1 px-2 py-2 max-md:py-0 relative  ">
                <img src={item.userimg} onClick={() => {
                  Zoomid === item.id ? setZoomid(null) : setZoomid(item.id)
                }} className={Zoomid === item.id ? 'absolute top-0 border-1 z-50   w-45 h-22 max-md:w-15 max-md:h-11  rounded-xl' : ' w-10 h-9 max-md:h-5 max-md:w-5    rounded-4xl'} alt="" />
              </td>
              <td className="border-1 px-2 py-2  max-md:py-0 ">{item.Name}</td>
              <td className="border-1 px-2 py-2 max-md:py-0">{item.phone}</td>
              <td className="border-1 px-2 py-2  max-md:py-0">{item.address}</td>
              <td className="border-1 px-2 py-2  max-md:py-0">{item.fees}</td>
              <td className="border-1 px-2 py-2   max-md:py-0">
                <button className="cursor-pointer" onClick={() => {
                  deleteitem(item.id)
                }}>
                  remove
                </button>
              </td>
              <td>
                <div className="flex items-center justify-center ">
                  <input type="checkbox" checked={Checkbox.includes(item.id)} onChange={() => {
                    checkboxtoggle(item.id)
                  }} name="" id="" />
                </div>
              </td>
            </tr>
          })}
        </tbody>
      </table>
    </div>
    </div>}

</>
}
export default Record;