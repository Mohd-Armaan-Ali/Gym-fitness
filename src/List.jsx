
import { createContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
export const contextapi = createContext()
export function Showdisplay({children}) {
  const [users, setusers] = useState(JSON.parse(localStorage.getItem('user'))||[])
  const deleteitem = (id) => {
    const d = users.filter((item) => {
      return item.id !== id
    })
    setusers(d)
    localStorage.setItem('user', JSON.stringify(d))
  }
  const [Zoomid, setZoomid] = useState(null)
  const [Checkbox, setCheckbox] = useState(JSON.parse(localStorage.getItem('checkbox')) || []);

  let c;
  c = users.filter((item) => {
    return Checkbox.includes(item.id)
  })
  console.log(c);
     
  let notdesposit;
   notdesposit = users.filter((item)=>{
  return   !Checkbox.includes(item.id)
})
console.log(notdesposit);


  let t=0
  if (c.length !== 0) {
    t = c.reduce((total, item) => {
      return total + Number(item.fees)
    }, 0)
    console.log(t);
  }
   let totalamount;
   if(users.length!==0){
  totalamount =users.reduce((total,item)=>{
        return   total+Number(item.fees)
    },0)
   }
   


  function checkboxtoggle(id) {
    const updated = Checkbox.includes(id) ? Checkbox.filter((item) => {
      return item !== id
    }) : [...Checkbox, id]
    setCheckbox(updated);
    localStorage.setItem('checkbox', JSON.stringify(updated))
  }

  
  return <>
    <contextapi.Provider value={{t,users,c,checkboxtoggle,Checkbox,deleteitem,Zoomid,setZoomid,setusers,totalamount,notdesposit}}>
      {children}
    </contextapi.Provider>
  </>
}
