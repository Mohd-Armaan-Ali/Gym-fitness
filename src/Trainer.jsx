import { useState } from "react"
import { Link } from "react-router-dom"


export function Trainer() {

    const [Trainer, setTrainer] = useState(JSON.parse(localStorage.getItem('Trainerdata')) || [])
    const deleteitem = (id) => {
        const c = Trainer.filter((item) => {
            return item.id !== id
        })
        setTrainer(c)
        localStorage.setItem('Trainerdata', JSON.stringify(c))
    }
    return <>

        <Link to='/Trainerform' className="bg-blue-500 text-white font-bold rounded-lg px-2 py-2  absolute left-30 mt-5  max-md:left-5 max-md:top-32  max-md:text-xs ">Add New +</Link>
        <div className="flex items-center justify-center my-2">
            <button className="bg-blue-500 text-white font-bold px-2  py-2  shadow-lg shadow-blue-300 rounded-lg">
                Trainer List
            </button>
        </div>
        <div className="flex items-center justify-center  mt-2">

            {Trainer.length === 0 ? <div>
                <h1>empty</h1>
            </div> : <div className="flex items-center ">
                <table className="text-center border-1 rounded-lg bg-gray-700 text-gray-200  max-md:text-[10px] ">
                    <thead className="border-1  ">
                        <tr >
                            <th className="border-1 px-1 py-1 " >Name</th>
                            <th className="border-1  px-1 py-1">Address</th>
                            <th className="border-1   px-1 py-1">Experiance</th>
                            <th className="border-1   px-1 py-1">Specialization</th>
                            <th className="border-1   px-1 py-1">Phone</th>
                            <th className="border-1   px-1 py-1">Timing</th>
                            <th className="border-1 px-1 py-1   ">Salary</th>
                            <th className="border-1   px-1 py-1">Action</th>
                        </tr>
                    </thead>
                    <tbody>

                        {Trainer.map((item) => {
                            return <tr>
                                <td className="border-1 px-1 py-1">{item.name}  </td>
                                <td className="border-1 px-1 py-1">{item.Address}  </td>
                                <td className="border-1 px-1 py-1">{item.Experiance}</td>
                                <td className="border-1 px-1 py-1"> {item.Specilization}</td>
                                <td className="border-1 px-1 py-1">{item.Phone}</td>
                                <td className="border-1 px-1 py-1  max-md:text-[5px]">{item.Shift}</td>
                                <td className="border-1 px-2 py-2  max-md:py-0">{item.Salary}</td>

                                <td className="border-1 px-1 py-1">
                                    <button onClick={() => {
                                        deleteitem(item.id)
                                    }}>Remove</button>
                                </td>
                            </tr>
                        })}

                    </tbody>
                </table>
            </div>}
        </div>

    </>
}
