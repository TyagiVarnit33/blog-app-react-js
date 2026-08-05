<<<<<<< HEAD
import React,{useState} from 'react'
import {Link , useNavigate} from 'react-router-dom'   
import {login as authlogin} from '../store/authslice'
import {Button , Logo , Input} from './index'
import {useDispatch} from 'react-redux'
import authService from '../appwrite/auth'
import {useForm} from 'react-hook-form'


function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register , handleSubmit} = useForm()
    const [error, setError] = useState("")

    const login = async(data) => {
        setError("")
        try {
           const session = await authService.login(data)
           if(session){
            const userData = await authService.getCurrentUser()
            if(userData) dispatch(authlogin({userData}));
            navigate("/")
           }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div
        className='flex items-center justify-center w-full'
        >
            <div className={`mx-auto w-full max-w-lg backdrop-blur-xl bg-slate-800/50 border border-white/10 rounded-3xl p-10 shadow-2xl relative overflow-hidden`}>
            <div className='mb-2  flex justify-center'>
                <span className='inline-block w-full max-w-25'>
                    <Logo width='100%'/>
                </span>
            </div>
            <h2 className="text-center text-3xl font-extrabold leading-tight text-white mb-2">Sign in to your account</h2>
                <p className="mt-2 text-center text-base text-slate-300">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-purple-400 transition-all duration-200 hover:text-purple-300 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
                {error && <p className='text-red-400 mt-8 text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20'>{error}</p>}
                <form onSubmit={handleSubmit(login)} className='mt-8'>
                    <div className='space-y-5'>
                        <Input
                        label = "Email: "
                        placeholder = "Enter your email"
                        type = "email"
                        {...register("email",{
                            required: true,
                            validate: {
                                matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                "Email address must be a valid address",
                            }
                        })}
                        />
                        <Input
                        label = "Password: "
                        type = "password"
                        placeholder = "Enter your password"
                        {...register("password",{
                            required: true,
                        })}
                        />
                        <Button
                        type="submit"
                        className='w-full'
                        >
                            Sign In
                        </Button>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login 
=======
import React,{useState} from 'react'
import {Link , useNavigate} from 'react-router-dom'   
import {login as authlogin} from '../store/authslice'
import {Button , Logo , Input} from './index'
import {useDispatch} from 'react-redux'
import authService from '../appwrite/auth'
import {useForm} from 'react-hook-form'


function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register , handleSubmit} = useForm()
    const [error, setError] = useState("")

    const login = async(data) => {
        setError("")
        try {
           const session = await authService.login(data)
           if(session){
            const userData = await authService.getCurrentUser()
            if(userData) dispatch(authlogin({userData}));
            navigate("/")
           }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div
        className='flex items-center justify-center w-full'
        >
            <div className={`mx-auto w-full max-w-lg backdrop-blur-xl bg-slate-800/50 border border-white/10 rounded-3xl p-10 shadow-2xl relative overflow-hidden`}>
            <div className='mb-2  flex justify-center'>
                <span className='inline-block w-full max-w-25'>
                    <Logo width='100%'/>
                </span>
            </div>
            <h2 className="text-center text-3xl font-extrabold leading-tight text-white mb-2">Sign in to your account</h2>
                <p className="mt-2 text-center text-base text-slate-300">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-purple-400 transition-all duration-200 hover:text-purple-300 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
                {error && <p className='text-red-400 mt-8 text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20'>{error}</p>}
                <form onSubmit={handleSubmit(login)} className='mt-8'>
                    <div className='space-y-5'>
                        <Input
                        label = "Email: "
                        placeholder = "Enter your email"
                        type = "email"
                        {...register("email",{
                            required: true,
                            validate: {
                                matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                "Email address must be a valid address",
                            }
                        })}
                        />
                        <Input
                        label = "Password: "
                        type = "password"
                        placeholder = "Enter your password"
                        {...register("password",{
                            required: true,
                        })}
                        />
                        <Button
                        type="submit"
                        className='w-full'
                        >
                            Sign In
                        </Button>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login 
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
