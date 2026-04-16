import { getPost } from '../api'
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'


export function ReadBlog() {

    const [post, setPost] = useState({})

    let params = useParams()
    const navigate = useNavigate()
    let id = params.id

    useEffect(() => {
        async function loadPost() {
            const data = await getPost(id)
            let date = new Date(data.dateCreated)
            data.dateCreated = date.toString().slice(4, 15)
            setPost(data)
        }
        loadPost()
    }, [])

    return (
        <div className="read-blog-container animate-in">
            <button className="nav-item" onClick={() => navigate(-1)} style={{marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--border)', background: 'white'}}>
                ← Back
            </button>
            <h1 className="blog-title">{post.title}</h1>
            <div className="blog-meta" style={{marginBottom: '24px'}}>
                <span className="post-date">{post.dateCreated}</span>
            </div>
            <h2 style={{fontSize: '20px', fontWeight: '400', color: 'var(--text)', marginBottom: '32px'}}>
                {post.description}
            </h2>
            {post.image?.data && (
                <div className="blog-image-container">
                    <img src={post.image.data} alt={post.title} className="blog-image"/>
                </div>
            )}
            <p className="blog-content">{post.content}</p>
        </div>
    )
}