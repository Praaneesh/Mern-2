import { Link } from 'react-router-dom'
import { pageData } from './pageData'
import { useNavigate } from 'react-router-dom'

export function Navbar() {
    const navigate = useNavigate()
    function handleLogout(){
        sessionStorage.removeItem("User")
        navigate("/")
    }
    
    return (
        <nav className='navbar'>
            <div className="nav-logo">
                <Link to="/home" style={{fontWeight: 800, fontSize: '1.5rem', background: 'var(--gradient-sunrise)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                    MERN.blog
                </Link>
            </div>
            <div className='nav-links'>
                {pageData.map((page) => {
                    return (
                        <Link to={page.path} className='nav-item'>
                            {page.name}
                        </Link>
                    )
                })}
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    )
}   