<<<<<<< HEAD
import React,{useState , useEffect} from 'react'
import { Container , PostForm } from '../Components'
import appwriteService from "../appwrite/config"
import { useNavigate ,useParams } from 'react-router-dom'


function EditPost() {
    const [post , setposts] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if(slug) {
            appwriteService.getPost(slug).then((post) => {
                if(post){
                    setposts(post)
                }
            }) 
        }else{
            navigate('/')
        }
    },[slug,navigate])
    return post ? (
        <div className='py-8'>
            <Container>
                <PostForm post = {post}/>
            </Container>
        </div>
    ) : null
}

export default EditPost
=======
import React,{useState , useEffect} from 'react'
import { Container , PostForm } from '../Components'
import appwriteService from "../appwrite/config"
import { useNavigate ,useParams } from 'react-router-dom'


function EditPost() {
    const [post , setposts] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if(slug) {
            appwriteService.getPost(slug).then((post) => {
                if(post){
                    setposts(post)
                }
            }) 
        }else{
            navigate('/')
        }
    },[slug,navigate])
    return post ? (
        <div className='py-8'>
            <Container>
                <PostForm post = {post}/>
            </Container>
        </div>
    ) : null
}

export default EditPost
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
