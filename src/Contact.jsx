import { useState } from "react";
import emailjs from '@emailjs/browser'

function Contactus() {
    const [name, setname] = useState('')
    const [email, setemail] = useState('')
    const [message, setmessage] = useState('')
    

    const date = new Date()

    function TrainerForm(e) {
        e.preventDefault();
        console.log('form submit');
    if(name  && email && message){
        if(message.length>=50  || message.length===200){
        emailjs.send('service_63so3j5', 'template_ewh21dd', { name, email, message, time: date.toLocaleTimeString() }, 'BdWIiLB_-bjm26eVR').then(()=>{
            alert('sent email Succesful ✔️')
            setname('')
            setemail('')
            setmessage('')
        }).catch((err)=>{
            console.log(err);
            console.log(err.status);
        })
        }else{
            alert('Enter the Message minimum 50 Character')
            return
        }

    }else{
        alert('plz fill all fields')
        return
    }
    }


    return <>
        <div className="grid grid-cols-3   max-md:grid-cols-1 mt-5  ">
            <div className="flex items-center justify-center">
                <div className="font-semibold text-white  text-center   flex items-center justify-center bg-blue-400 mx-2 my-2 px-2 py-2 rounded-lg w-65 shadow-lg shadow-blue-500 ">
                    <div  >
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4a6jSkh0U0TsFr8FFyXGLCRm35OsHN_TG6c7Ehrh6pIc7svb5c63ppgHG&s=10" className="w-12 ml-15  rounded-4xl" alt="" srcset="" />
                        <h2>Phone Number</h2>
                        <h2 >1800-000-999 <span>(Toll free)</span> </h2>
                        <h2 ><span>Call -</span>  8888999980</h2>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center ">
                <div className="font-semibold text-white  text-center   flex items-center justify-center bg-blue-400 mx-2 my-2 px-2 py-2 rounded-lg w-65 shadow-lg shadow-blue-500">
                    <div >
                        <a href="https://www.google.com/maps/place/Royal+gym/@28.0305639,79.1213116,19z/data=!4m7!3m6!1s0x397545dab8fe7d7f:0xf82ad3018ecc7436!4b1!8m2!3d28.030553!4d79.1218024!16s%2Fg%2F11r10h40cn?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D">
                            <img src="https://banner2.cleanpng.com/20180407/vue/avgs9z554.webp" className="w-12.5 ml-13 rounded-4xl" alt="" srcset="" />
                        </a>
                        <h2>Location</h2>
                        <h2>Badaun ,Uttarpradesh</h2>
                        <h2>243601</h2>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center">
                <div className="font-semibold text-white  text-center   flex items-center justify-center bg-blue-400 mx-2 my-2 px-2 py-2 rounded-lg w-65 shadow-lg shadow-blue-500">
                    <div>
                        <a href="mailto:Royalgym@gmail.com">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbToW_BnGhlUJBfe0zG_FCuMz0QAvGgAztH4F1Wp6ZEg&s=10" className="w-12  ml-14 rounded-4xl" alt="" srcset="" />
                        </a>
                        <h2 className="my-1"> Email </h2>
                        <h2 className="my-1">Royalgym@gmail.com</h2>
                    </div>
                </div>
            </div>
        </div> 
        <div className="flex items-center justify-center mt-5  ">
            <div className="text-center   shadow-lg shadow-blue-500   bg-blue-400  w-65  h-65 max-md:w-[90%] max-md:mx-5  max-md:px-1 max-md:py-1 px-3 py-3 rounded-lg ">
                <h1 className="text-xl text-white font-bold">Contact-Us</h1>
                <div className="flex items-center justify-center">
                    <div className="w-65">
                        <form   onSubmit={TrainerForm}>
                            <input  value={name}   className="bg-blue-100  px-1 py-1 rounded-lg mx-2 my-2" type="text" placeholder="Enter the Name  " onChange={(e) => {
                                setname(e.target.value)
                            }} />
                            <input  value={email} className="bg-blue-100  px-1 py-1 rounded-lg mx-2 my-2" type="email" name="" placeholder='Email' id="" onChange={(e) => {
                                setemail(e.target.value)
                            }} />
                            <input  value={message} maxLength={200}  className="bg-blue-100  h-14  px-1 py-1 rounded-lg mx-2 my-2"  placeholder="write a  Message" type="text" onChange={(e) => {
                                setmessage(e.target.value)
                            }} />
                            <button type="submit"  className="bg-green-500 text-white font-bold rounded-lg px-2 py-2   text-sm" >     Submit   </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

    </>
}


export default Contactus;