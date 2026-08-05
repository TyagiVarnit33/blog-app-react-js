<<<<<<< HEAD
import React, { useState, useEffect } from 'react'
import { Container, PostCard } from '../Components'
import appwriteservice from '../appwrite/config'

function AllPost() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteservice.getPosts().then((res) => {
            if (res) {
                setPosts(res.documents)
            }
        })
    }, [])

    return (
        <div className='w-full py-12 lg:py-16'>
            <Container>
                <div className='flex flex-wrap -mx-3'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-3 w-full sm:w-1/2 md:w-1/3 lg:w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

=======
import React, { useState, useEffect } from 'react'
import { Container, PostCard } from '../Components'
import appwriteservice from '../appwrite/config'

function AllPost() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteservice.getPosts().then((res) => {
            if (res) {
                setPosts(res.documents)
            }
        })
    }, [])

    return (
        <div className='w-full py-12 lg:py-16'>
            <Container>
                <div className='flex flex-wrap -mx-3'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-3 w-full sm:w-1/2 md:w-1/3 lg:w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
export default AllPost