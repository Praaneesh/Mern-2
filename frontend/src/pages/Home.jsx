import {getPosts} from '../api'
import {useState,useEffect} from  'react'
import {BlogCard} from '../components/BlogCard'
export function Home(){

    const [posts,setPosts] = useState([])

    useEffect(() => {
        async function loadAllPosts(){
            const data = await getPosts()
            data.sort((d1,d2) => d2.dateCreated - d1.dateCreated)
            setPosts(data)
        }
        loadAllPosts()
    } ,[])

    return(
        <div className="posts animate-in">
            {posts.map((post) => {
                return(
                    <BlogCard post={post} key={post._id}/>
                )
            })}
        </div>
    )
}