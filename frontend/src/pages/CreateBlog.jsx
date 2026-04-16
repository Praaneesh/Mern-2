import { createPost } from '../api'
import { useState ,useRef} from 'react'
import { useNavigate } from 'react-router-dom'

export function CreateBlog() {
    const navigate = useNavigate()

    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")
    const [content,setContent] = useState("")
    const [file,setFile] = useState()
    const MAX_FILE_SIZE = 15 * 1024 * 1024
    const inputFile = useRef(null)

    async function handleSubmit(e) {
        e.preventDefault()
        let submitobject = {
            title : title,
            description : description,
            content : content,
            author : null,
            dateCreated : new Date(),
            file:file
        }
        await createPost(submitobject)
        navigate("/home")
    }

    function handleFileUpload(e){
        const file = e.target.files[0]
        const fileExtension = file.name.substring(file.name.lastIndexOf('.'))
        if(fileExtension != ".jpg" && fileExtension != ".png" && fileExtension != ".jpeg"){
            alert("Please upload a valid image file")
            inputFile.current.value = ""
            inputFile.current.type = "file"
            return
        }
        if(file.size > MAX_FILE_SIZE){
            alert("Please upload a file smaller than 15MB")
            inputFile.current.value = ""
            inputFile.current.type = "file"
            return
        }
        setFile(file)
    }

    return (
        <div className="page-container animate-in">
            <form className="form-card" onSubmit={handleSubmit}>
                <h1 className="form-title">Create New Post</h1>
                
                <div className="form-group">
                    <label className="form-label">Title</label>
                    <input className="form-input" placeholder="Enter a catchy title..." onChange={(e) => setTitle(e.target.value)} maxLength={100} required/>
                </div>

                <div className="form-group">
                    <label className="form-label">Description</label>
                    <input className="form-input" placeholder="A short summary of your post..." onChange={(e) => setDescription(e.target.value)} maxLength={100} required/>
                </div>

                <div className="form-group">
                    <label className="form-label">Content</label>
                    <textarea className="form-textarea" placeholder="Write your story here..." onChange={(e) => setContent(e.target.value)} maxLength={5000} required/>
                </div>

                <div className="form-group">
                    <label className="form-label">Header Image</label>
                    <input type="file" className="form-input" style={{padding: '10px'}} name="file" onChange={handleFileUpload} ref={inputFile} required/>
                </div>

                <button className="btn-primary" type="submit">Publish Post</button>
            </form>
        </div>
    )
}