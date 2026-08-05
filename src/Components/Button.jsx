<<<<<<< HEAD
import React from 'react'

function Button({
    children,
    type = 'button',
    bgColor = 'bg-blue-500',
    textColor = 'text-white',
    classname = '',
    ...props
}) {
    return (
        <button className={`px-6 py-2.5 rounded-xl font-medium shadow-lg hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 ${bgColor === 'bg-blue-500' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500' : bgColor} ${textColor} ${classname}`} {...props}>
            {children}
        </button>
    )
}

export default Button
=======
import React from 'react'

function Button({
    children,
    type = 'button',
    bgColor = 'bg-blue-500',
    textColor = 'text-white',
    classname = '',
    ...props
}) {
    return (
        <button className={`px-6 py-2.5 rounded-xl font-medium shadow-lg hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 ${bgColor === 'bg-blue-500' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500' : bgColor} ${textColor} ${classname}`} {...props}>
            {children}
        </button>
    )
}

export default Button
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
