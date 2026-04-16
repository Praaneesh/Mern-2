import {verifyUser} from '../api'
import {useState,useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'

export function Login(){

    const [user ,setUser] = useState({
        email : "",
        password : ""
    })

    const navigate = useNavigate();

    async function handleChange(e){
        setUser({...user , [e.target.id] : e.target.value})
    }
    
    async function handleSubmit(e){
        e.preventDefault();
        let response = await verifyUser(user);
        if(response){
            sessionStorage.setItem("User",response)
            axios.defaults.headers.common["Authorization"] = `Bearer ${response}`
            navigate("/home")
        }else{
            alert("Invalid credentials")
        }
    }

    return (
        <div className="page-container animate-in">
            <form className="form-card" onSubmit={handleSubmit}>
                <h1 className="form-title">Welcome Back</h1>
                <p style={{textAlign: 'center', color: 'var(--text)', marginBottom: '12px'}}>Login to your account to continue</p>
                
                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" type="email" id="email" placeholder="email@example.com" onChange={handleChange} required/>
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input className="form-input" type="password" id="password" placeholder="••••••••" onChange={handleChange} required/>
                </div>

                <button className="btn-primary" type="submit">Sign In</button>
                
            </form>
        </div>
    )
}