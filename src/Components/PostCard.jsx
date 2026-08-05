<<<<<<< HEAD
import React from 'react'
import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'


function PostCard({$id, title, featuredImage}) {
    return (
        <Link to={`/post/${$id}`}>
            <div className='w-full backdrop-blur-xl bg-slate-800/40 hover:bg-slate-800/60 transition-all duration-300 border border-white/10 rounded-2xl p-4 shadow-xl hover:shadow-purple-500/20 group h-full flex flex-col'>
                <div className='w-full justify-center mb-4 overflow-hidden rounded-xl relative'>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                    <img src={appwriteService.getFilePreview(featuredImage)} alt={title} className='rounded-xl w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500'/>
                </div>
                <h2 className='text-xl font-bold text-slate-100 group-hover:text-purple-300 transition-colors line-clamp-2'>
                    {title}
                </h2>
            </div>
        </Link>
    )
}

export default PostCard
=======
import React from 'react'
import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'


function PostCard({$id, title, featuredImage}) {
    return (
        <Link to={`/post/${$id}`}>
            <div className='w-full backdrop-blur-xl bg-slate-800/40 hover:bg-slate-800/60 transition-all duration-300 border border-white/10 rounded-2xl p-4 shadow-xl hover:shadow-purple-500/20 group h-full flex flex-col'>
                <div className='w-full justify-center mb-4 overflow-hidden rounded-xl relative'>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                    <img src={appwriteService.getFilePreview(featuredImage)} alt={title} className='rounded-xl w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500'/>
                </div>
                <h2 className='text-xl font-bold text-slate-100 group-hover:text-purple-300 transition-colors line-clamp-2'>
                    {title}
                </h2>
            </div>
        </Link>
    )
}

export default PostCard
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
