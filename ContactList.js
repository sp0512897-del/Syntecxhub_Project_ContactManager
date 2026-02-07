import {useEffect,useState} from "react";
import axios from "axios";
export default function ContactList(){
 const [d,setD]=useState([]);
 useEffect(()=>{axios.get("http://localhost:5000/api/contacts").then(r=>setD(r.data));},[]);
 return(<ul>{d.map(x=><li key={x._id}>{x.name}-{x.phone}</li>)}</ul>);}