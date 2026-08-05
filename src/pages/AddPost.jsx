<<<<<<< HEAD
import React from 'react'
import { Container, PostForm } from '../Components'
function AddPost() {
    return (
        <div className='py-12 lg:py-16'>
            <Container>
                <div className="max-w-4xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 pointer-events-none"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 pointer-events-none"></div>

                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 mb-8 text-center tracking-tight pb-2 drop-shadow-sm">Create a New Post</h1>
                    
                    <div className="relative z-10">
                        <PostForm/>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default AddPost
=======
import React from 'react'
import { Container, PostForm } from '../Components'
function AddPost() {
    return (
        <div className='py-12 lg:py-16'>
            <Container>
                <div className="max-w-4xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 pointer-events-none"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 pointer-events-none"></div>

                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 mb-8 text-center tracking-tight pb-2 drop-shadow-sm">Create a New Post</h1>
                    
                    <div className="relative z-10">
                        <PostForm/>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default AddPost
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
