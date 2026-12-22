import axios from "axios";
import { useEffect, useState } from "react";

export default function App(){
    const API =  "http://localhost:4000";
    const [user ,setUsers]=useState([])
    const [form,setForm]=useState({
        name:"",
        email:"",
        phone:""
    })
    //////REading All data from backend
    const readuser = async()=>{
        const res = await axios.get(`${API}/read`)
        setUsers(res.data)
    }
    useEffect(()=>{
        readuser()
    },[])

    /////CREATIING ALLL DATA FROM BODY
    const createuUser = async ()=>{
        if(!form.name || !form.email || !form.phone) {
            return alert("all field are required");
        }
        await axios.post(`${API}/create`,form);
        setForm({name:"",email:"",phone:""})
        readuser();
    }

    ///////// Update data from 
    const updateUser = async (id,old)=>{
        const name= prompt("enter your name",old.name)
         const email= prompt("enter your name",old.email)
          const phone= prompt("enter your name",old.phone)
          if(!name || !email || !phone)
        return
          axios.put(`${API}/update/${id}`,{
            name,email,phone
          })
          readuser()

    }

    //////// Delete data 
    const deleteUser = async()=>{
        if(!window.confirm("delete the user")) 
            return
        axios.delete(`${API}/delete/${id}`);
        readuser()
        return(
            <div className="container">
                <h2>user Management</h2>
                 {/*form start */}
                 <div className="form">
                    <input 
                    placeholder="Name"
                    value={form.name}
                    onChange={(e)=>setForm({...form , name :e.target.value})}
                    >
                    </input>
                     <input 
                    placeholder="email"
                    value={form.email}
                    onChange={(e)=>setForm({...form , email :e.target.value})}
                    >
                    </input>
                     <input 
                    placeholder="phone"
                    value={form.phone}
                    onChange={(e)=>setForm({...form , phone :e.target.value})}
                    >
                    </input>
                    <button onClick={adduser}>Add user</button>
                 </div>
                {/*table start*/}
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                             <th>Email</th>
                              <th>PHONE</th>
                               <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tbody>
          {user.map((u) => (
                <tr key={u._id}>
              <td>{u.name}</td>
                   <td>{u.email}</td>
               <td>{u.phone}</td>
               <td>
                <button
                className="edit"
                onClick={()=>updateUser(u_id,u)}
                
                
                >  Edit </button>

                <button
                className="delete"
                onClick={()=>updateUser(u)}
                
                
                >  delete </button>
               </td>
    </tr>
  ))}
</tbody>

                       
                    </tbody>
                        
                    
                </table>
            </div>
        )
    }
}