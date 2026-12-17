import type { AuthReducerInterface } from '../../types/AuthReducerTypes'

const initialState: AuthReducerInterface = {
    currentUser: null
}
export const authReducer = (state = initialState, action: any) => {
    switch(action.type) {
        case 'SET_CURRENT_USER':
            return {...state, currentUser: action.payload} 
        default:
            return state  
    }
}