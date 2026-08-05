<<<<<<< HEAD
import {configureStore} from '@reduxjs/toolkit'
import authreducer from "./authslice"

const store = configureStore({
    reducer: {
        auth:authreducer
        
    }
});
console.log(typeof authreducer);

=======
import {configureStore} from '@reduxjs/toolkit'
import authreducer from "./authslice"

const store = configureStore({
    reducer: {
        auth:authreducer
        
    }
});
console.log(typeof authreducer);

>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
export default store