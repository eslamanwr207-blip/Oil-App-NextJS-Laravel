"use client"

// import styles from "./login.module.css";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import './auth.css';


export default function Login(){
    const [formData, setFormData] = useState({email: "", password: ""});
    const [message, setMessage] = useState("");
    const router = useRouter();

    const handleChange=(e)=>{
        setFormData({...formData, [e.target.name]: e.target.value});
        localStorage.setItem("email", formData.email);
    };

    const handleSubmit = async (e)=>{
        e.preventDefault();
        setMessage("")

        try{
            const response = await axios.post("http://localhost/first_shop/public/api/login", formData)
            const data = response.data;
            if(response.status === 200){
                localStorage.setItem("token", data.token);
                router.push('/')
            }else{
                setMessage(data.error || "Login Failded")
            }
        }catch(error){
            if(error.response){
                setMessage(error.response.data.error || "Login failed");
            }else{
                setMessage("Error connecting to server");
                
            }
        }
    }
    return(
    <div className="auth" >
      <h1>تسجيل الدخول</h1>
      <form className="form" onSubmit={handleSubmit} >
        <label>البريد الالكتروني</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        <label>كلمة السر</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange}/>
        <div className="button">
          <button type="submit">تسجيل</button>
          </div>
        </form>
      <div class="a" >
        <a id="anthor_button" href="register">انشاء حساب</a>

      </div>
    </div>
    )
}