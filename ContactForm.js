import {useState} from "react";
import axios from "axios";
export default function ContactForm(){
 const [c,setC]=useState({name:"",email:"",phone:""});
 return(<div>
 <input placeholder="Name" onChange={e=>setC({...c,name:e.target.value})}/>
 <input placeholder="Email" onChange={e=>setC({...c,email:e.target.value})}/>
 <input placeholder="Phone" onChange={e=>setC({...c,phone:e.target.value})}/>
 <button onClick={()=>axios.post("http://localhost:5000/api/contacts",c)}>Add</button>
 </div>);}