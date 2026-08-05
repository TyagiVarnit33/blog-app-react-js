<<<<<<< HEAD
import React,{useId} from 'react'

function Select({
    options,
    lable,
    classname,
    ...props
},ref) {
    const id = useId()  
    return (
        <div className='w-full'>
            {lable && <label htmlFor={id} className='inline-block mb-1 pl-1 font-medium text-slate-300'>{lable}</label>}
            <select
            id={id}
            {...props}
            ref={ref}
            className={`px-4 py-2.5 rounded-xl bg-slate-800 text-white outline-none focus:bg-slate-700 duration-200 border border-white/10 focus:border-purple-500 w-full shadow-inner shadow-black/20 font-light ${classname}`}
            >
                {options?.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default React.forwardRef(Select)
=======
import React,{useId} from 'react'

function Select({
    options,
    lable,
    classname,
    ...props
},ref) {
    const id = useId()  
    return (
        <div className='w-full'>
            {lable && <label htmlFor={id} className='inline-block mb-1 pl-1 font-medium text-slate-300'>{lable}</label>}
            <select
            id={id}
            {...props}
            ref={ref}
            className={`px-4 py-2.5 rounded-xl bg-slate-800 text-white outline-none focus:bg-slate-700 duration-200 border border-white/10 focus:border-purple-500 w-full shadow-inner shadow-black/20 font-light ${classname}`}
            >
                {options?.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default React.forwardRef(Select)
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
