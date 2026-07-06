import { BlogCard } from "../components/BlogCard"
import{useState,useEffect} from "react"
import {getPosts} from "../api"
import * as jwt_decode from "jwt-decode"

export function Profile(){

    const [post,setPost] = useState([])
    const [user,setUser] = useState({})
    
    useEffect(() => {
        async function loadUserData(){
            let token = sessionStorage.getItem("User")
            let decodedUser = jwt_decode.jwtDecode(token)
            const allPosts = await getPosts()
            const filterPosts = allPosts.filter((post) => post.author == decodedUser._id)

            setPost(filterPosts)
            setUser(decodedUser)
        }
        loadUserData()
    },[])
    return (
        <div className="page-container animate-in" style={{flexDirection: 'column', alignItems: 'flex-start', maxWidth: '1000px', margin: '0 auto'}}>
            <div className="form-card" style={{maxWidth: '100%', marginBottom: '40px', background: 'var(--gradient-sunrise)', color: 'white'}}>
                <h1 style={{color: 'white', marginBottom: '8px'}}>{user.name}</h1>
                <p style={{opacity: 0.9}}>{user.email}</p>
                <div style={{marginTop: '16px', fontSize: '14px', fontWeight: 600, background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px', width: 'fit-content'}}>
                    Member since: {user.joinDate ? new Date(user.joinDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '2024'}
                </div>
            </div>

            <h1 className="form-title" style={{textAlign: 'left', marginBottom: '24px'}}>Your Posts</h1>
            <div className="posts" style={{padding: 0, gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', width: '100%'}}>
                {post.length > 0 ? (
                    post.map((p) => <BlogCard post={p} key={p._id} />)
                ) : (
                    <p style={{gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--text)'}}>
                        You haven't written any posts yet.
                    </p>
                )}
            </div>
        </div>
    )
}
