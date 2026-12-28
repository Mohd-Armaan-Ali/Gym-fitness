import { useEffect, useId, useState ,useRef, useContext} from "react"
import { Link, useNavigate } from "react-router-dom";
import { contextapi } from "./List";

  function   Form(){
      const ed= Math.random()*100+1;
    const Id=  Math.round(ed)
    const [file,setfile]=useState('')
    const [name,setname]=useState('');
    const [Phone,setPhone]=useState('')    
    const [Address,setAddress]=useState('')
    const [s,sets]=useState('')   
    const [fee1,setfee1]=useState(500)
    const [fee2,setfee2]=useState(850)
    const [fee3,setfee3]=useState(1300)
    const [fee5,setfee5]=useState(2000)       
    const navigate=useNavigate();
    const {setusers,users}=useContext(contextapi)
    const date=new Date()
    const c={Date:date.toLocaleDateString(), userimg:file, id:Id,Name:name,phone:Phone,address:Address,fees:s}
         console.log(c); 
    function  handle(){
        if(file.trim()   &&  name.trim() && Phone.trim() && Address.trim() && s.trim()){
        const m=users.find((item)=>{
             if(item.Name.toLowerCase()===c.Name.toLowerCase())
             {
                return   item;
             }
        })
        if(m){
         alert('it is already exist')         
        } 
        else {
      const c2= confirm('are you confirm details')
      const Phonenumber =/^[6-9]\d{9}$/
     const Name=/^[a-zA-Z]+$/
      if(Name.test(name)){
      if(Phonenumber.test(Phone) && c.phone.length===10){
        if(c2){
          let updated=[...users,c]
        setusers(updated)
       localStorage.setItem('user',JSON.stringify(updated))
         navigate('/record')
      }
      }else{
        alert('wrong phone number')
      }
      }else{
      alert('enter the Correct name')
      return;
      }
        }
        }else{
           alert('plz fill all fields') 
           return;
        }
    }    
    
  const imghandle =(e)=>{
   const f=e.target.files[0]
   console.log(f);
   const reader=new FileReader();
   reader.readAsDataURL(f)
   reader.onload=()=>{
    setfile(reader.result)  
   }
  }
console.log((10*20/100)*100);

  
    return <>
          <div>
      <div   className="absolute left-90 max-[1100px]:left-50  max-md:left-70 top-40">
             <Link to='/'  className="bg-blue-500 rounded-lg px-2 py-2 font-bold  max-md:text-xs  text-white">⮜ Back</Link>
      </div>
      <div  className=" flex items-center justify-center ">
        <div  className="w-90 shadow-xl px-2 py-2  mt-13   ">
<<<<<<< HEAD
          <label htmlFor="name"> Name  </label>
    <input type="text"   value={name}  className="mx-2 my-5  border-1  rounded-lg   "  onChange={(e)=>{
     setname(e.target.value)
    }}  placeholder="Enter Name"  id="name" maxLength={7}  />
    <div>
    <label htmlFor="tel">Phone</label>
    <input type='tel'  className="mx-2 my-3 border-1  rounded-lg  "  value={Phone} onChange={(e)=>{
       setPhone(e.target.value);
    }} placeholder="Mobile no." id="tel"  maxLength={10} />

    </div>
    <label htmlFor="Addres">Address</label>
     <input type="text"  className="mx-2 my-5 border-1 rounded-lg  "  onChange={(e)=>{
            setAddress(e.target.value)
        
     }} placeholder="Address" maxLength={15} name="" id="Addres" />
=======
    <input type="text"   value={name}  className="mx-2 my-5   "  onChange={(e)=>{
     setname(e.target.value)
    }}  placeholder="Enter Name"   maxLength={7}  />
    <div>
    <input type='tel'  className="mx-2 my-3  "  value={Phone} onChange={(e)=>{
       setPhone(e.target.value);
    }} placeholder="Mobile no."   maxLength={10} />

    </div>
     <input type="text"  className="mx-2 my-5   "  onChange={(e)=>{
            setAddress(e.target.value)
        
     }} placeholder="Address" maxLength={15} name=""  />
>>>>>>> 6bc9ff6dd0b6f3ae7fb86effe8fcd866d1c70397

     <select name="" id="" className="mx-2 my-5     text-black" value={s} onChange={(e)=>{
    sets(e.target.value)
     }}  >
          <option  >Select-fees</option>
        <option value={fee1}>1-Month</option>
        <option value={fee2}>2-Month</option>
        <option value={fee3}>3-Month</option>
        <option value={fee5}>5-Month</option>
     </select>
     <input type='number'  className="font-semibold mx-2 my-5  text-black  " disabled value={s} readOnly placeholder='  Amount' />
    <input className="bg-gray-300 font-semibold px-2 w-34  mx-2 my-5" type="file" onChange={imghandle}    name="" id="" />
     <button  onClick={handle}  className="mx-2 my-5 bg-blue-500 rounded-lg px-2 py-2 font-bold text-white  text-sm" >Add-User</button>
             </div>
           </div>
         </div>

    </>
}
export default Form;
