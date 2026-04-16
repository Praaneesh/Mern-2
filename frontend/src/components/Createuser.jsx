import {createUser} from '../api'
import {useState,useEffect} from 'react'

export function CreateUser(){

    const [user ,setUser] = useState({
        name : "",
        email : "",
        password : ""
    })

    async function handleChange(e){
        setUser({...user , [e.target.id] : e.target.value})
    }
    
    async function handleSubmit(e){
        e.preventDefault();
        try {
            console.log("Submitting user:", user);
            let response = await createUser(user);
            
            if(response.status !== 200){
                alert("User not created");
            }else{
                alert("User created successfully");
            }
        } catch (error) {
            console.error("Error creating user:", error);
            alert("Error creating user");
        }
    }

    return (
        <div className="page-container animate-in">
            <form className="form-card" onSubmit={handleSubmit}>
                <h1 className="form-title">Join the Community</h1>
                <p style={{textAlign: 'center', color: 'var(--text)', marginBottom: '12px'}}>Create an account to start writing and sharing stories.</p>
                
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" type="text" id="name" placeholder="John Doe" onChange={handleChange} required/>
                </div>

                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" type="email" id="email" placeholder="john@example.com" onChange={handleChange} required/>
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input className="form-input" type="password" id="password" placeholder="••••••••" onChange={handleChange} required/>
                </div>

                <button className="btn-primary" type="submit">Create Account</button>
            </form>
        </div>
    )
}