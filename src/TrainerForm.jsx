import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
export function TrainerForm() {

    const [Name, setName] = useState('')
    const [phone, setphone] = useState(null)
    const [Address, setAddress] = useState('')
    const [Specilization, setSpecilization] = useState('')
    const [Experiance, setExperiance] = useState('')
    const [data, setdata] = useState([])
    const [shift,setshift]=useState(JSON.parse(localStorage.getItem('shift'))||'')
    
    const navigate = useNavigate()
    const regex = /^[6-9]\d{9}$/
    const nameregex = /^[a-zA-Z]+$/
    if(shift){
        localStorage.setItem('shift',JSON.stringify(shift))
    }
    function m() {
        if (Name && phone && Address && Specilization && Experiance) {
            if (nameregex.test(Name)) {
                if (regex.test(phone)) {
                    let c = { id: Date.now(), name: Name, Phone: phone, Address, Specilization: Specilization, Experiance: Experiance,Shift:shift==='Day'?'Morning :6:00 AM to Evening : 7:00 PM':'Evening : 7:00 PM to Evening : 11:00 PM',Salary:Specilization==='All'?15000:10000}
                    let updated = [...data, c]
                    setdata(updated)
                    localStorage.setItem('Trainerdata', JSON.stringify(updated))
                    navigate('/Trainerdetail')
                } else {
                    alert('Enter Correct Phone Number')
                }
            } else {
                alert('Enter Correct Name')
            }
        } else {
            alert('plz fill all fields')
        }
    }

    return <>
        <Link to='/Trainerdetail'   className="absolute left-100 mt-5 max-md:left-70  bg-blue-500 rounded-lg px-2 py-2 text-white font-bold">Back</Link>
        <div>
            <div className="flex items-center justify-center mt-10">
                <div className="w-65 ">
                    <input type="text" className=" my-3" value={Name} onChange={(e) => {
                        setName(e.target.value)
                    }} placeholder="Name" />
                    <input type="tel" className=" my-3" value={phone} maxLength={10} onChange={(e) => {
                        setphone(e.target.value)
                    }} placeholder="Mobile no." id="" />
                    <input type="text" value={Address} className=" my-3"   onChange={(e) => {
                        setAddress(e.target.value)
                    }} placeholder="Address" />
                    <select value={Specilization} className=" my-3"   onChange={(e) => {
                        setSpecilization(e.target.value)
                    }}>
                        <option value="">Specialization</option>
                        <option value="Weight Traning">Weight Traning</option>
                        <option value="Cario"> Cario</option>
                        <option value='Yoga'>Yoga</option>
                       <option value='All'>All</option>
                    </select>
                    <select value={Experiance} className=" my-3"  onChange={(e) => {
                        setExperiance(e.target.value)
                    }}>
                        <option value=""> Experience </option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5+">5+</option>
                    </select>
                    <h2>Timing / Shift</h2>
               <div   className="flex  ">
                    <label htmlFor="r1" >Day Shift</label>   <input type="radio"   checked={shift==='Day'}  onChange={()=>{
                        setshift('Day')
                    }}  className="mx-2"  name="" id="r1" />
                    </div>

                    <div  className="flex  gap-1  font-semibold text-gray-500">
                    <h2>Morning :6:00 AM </h2>
                    <h2>Evening : 7:00 PM</h2>
                    </div>
                    <div   className="flex   ">
                        <label htmlFor="r">Night Shift</label>
          <input type="radio"  onChange={()=>{
            setshift('night')
            
          }}  checked={shift==='night'}  className="mx-2"  name="" id="r" />
                    </div>
                      <div  className="flex  gap-1  font-semibold   text-gray-500 ">
                    <h2>Evening : 7:00 PM  </h2>
                    <h2>Evening : 11:00 PM</h2>
                    </div>
                    <button className=" mx-3  bg-blue-500 text-white rounded-lg font-bold   px-2 py-1 mt-4"  onClick={m}>Add<span  className="text-lg">+</span></button>
                                    </div>
            </div>
        </div>
    </>
}