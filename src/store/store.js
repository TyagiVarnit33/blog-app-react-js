import {configureStore} from '@reduxjs/toolkit'
import authreducer from "./authslice"

const store = configureStore({
    reducer: {
        auth:authreducer
        
    }
});
console.log(typeof authreducer);

export default store