<<<<<<< HEAD
import React ,{useId} from 'react'

const Input = React.forwardRef( function Input({
    label,
    type = "text",
    classname = "",
    ...props

} , ref){
    const id = useId()
    return (
        <div className='w-full'>
            {label && <label className='inline-block mb-1 pl-1 font-medium text-slate-300' htmlFor={id}>
                {label}
                </label>
                }
            <input 
            type={type}
            className={`px-4 py-2.5 rounded-xl bg-white/5 text-white outline-none focus:bg-white/10 duration-200 border border-white/10 focus:border-purple-500 w-full backdrop-blur-sm shadow-inner shadow-black/20 font-light ${classname}`}
            ref={ref}
            {...props}
            id={id}
            />
        </div>
        
    )
})

export default Input
=======
import React ,{useId} from 'react'

const Input = React.forwardRef( function Input({
    label,
    type = "text",
    classname = "",
    ...props

} , ref){
    const id = useId()
    return (
        <div className='w-full'>
            {label && <label className='inline-block mb-1 pl-1 font-medium text-slate-300' htmlFor={id}>
                {label}
                </label>
                }
            <input 
            type={type}
            className={`px-4 py-2.5 rounded-xl bg-white/5 text-white outline-none focus:bg-white/10 duration-200 border border-white/10 focus:border-purple-500 w-full backdrop-blur-sm shadow-inner shadow-black/20 font-light ${classname}`}
            ref={ref}
            {...props}
            id={id}
            />
        </div>
        
    )
})

export default Input
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
