<<<<<<< HEAD
import React,{useEffect , useState} from 'react'
import appwriteService from "../appwrite/config"
import { Container , PostCard } from '../Components'
import { useSelector } from 'react-redux'

function Home() {
    const [posts , setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        appwriteService.getPosts().then((res) => {
            if(res){
                setPosts(res.documents)
            }
        })
    } , [])

    if(posts.length === 0){
        return (
             <div className="w-full py-16 mt-4 text-center min-h-[50vh] flex flex-col justify-center">
                <Container>
                    <div className="flex flex-wrap justify-center items-center">
                        <div className="p-10 w-full max-w-2xl backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
                            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 pb-2">
                                {authStatus ? "No Posts Available..." : "Login to Read Posts"}
                            </h1>
                            <p className="mt-4 text-slate-300">
                                {authStatus ? "Be the first to share your thoughts by heading over to the Add Post section!" : "Discover amazing content shared by the community."}
                            </p>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-12 lg:py-16'>
            <Container>
                <div className='flex flex-wrap -mx-3'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-3 w-full sm:w-1/2 md:w-1/3 lg:w-1/4'>
                            <PostCard {...post}/>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
=======
import React,{useEffect , useState} from 'react'
import appwriteService from "../appwrite/config"
import { Container , PostCard } from '../Components'
import { useSelector } from 'react-redux'

function Home() {
    const [posts , setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        appwriteService.getPosts().then((res) => {
            if(res){
                setPosts(res.documents)
            }
        })
    } , [])

    if(posts.length === 0){
        return (
             <div className="w-full py-16 mt-4 text-center min-h-[50vh] flex flex-col justify-center">
                <Container>
                    <div className="flex flex-wrap justify-center items-center">
                        <div className="p-10 w-full max-w-2xl backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
                            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 pb-2">
                                {authStatus ? "No Posts Available..." : "Login to Read Posts"}
                            </h1>
                            <p className="mt-4 text-slate-300">
                                {authStatus ? "Be the first to share your thoughts by heading over to the Add Post section!" : "Discover amazing content shared by the community."}
                            </p>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-12 lg:py-16'>
            <Container>
                <div className='flex flex-wrap -mx-3'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-3 w-full sm:w-1/2 md:w-1/3 lg:w-1/4'>
                            <PostCard {...post}/>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
