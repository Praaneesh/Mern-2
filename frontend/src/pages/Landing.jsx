import {CreateUser} from '../components/createuser'
import {Login} from '../components/Login'
import {useState,useEffect} from 'react'

export function Landing(){

    const [view , setView] = useState(0)
    return (
        <div className="page-container animate-in" style={{flexDirection: 'column'}}>
            <h1 style={{fontSize: '3rem', marginBottom: '2rem', background: 'var(--gradient-sunrise)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                MERN.blog
            </h1>
            {!view ? (
                <>
                    <Login />
                    <button className="nav-item" onClick={() => setView(!view)} style={{marginTop: '20px', border: 'none', background: 'none', textDecoration: 'underline'}}>
                        Need an account? Create one here
                    </button>
                </>
            ) : (
                <>
                    <CreateUser />
                    <button className="nav-item" onClick={() => setView(!view)} style={{marginTop: '20px', border: 'none', background: 'none', textDecoration: 'underline'}}>
                        Already have an account? Log in
                    </button>
                </>
            )}
        </div>
    )
}