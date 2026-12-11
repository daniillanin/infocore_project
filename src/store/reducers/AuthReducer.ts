import type { AuthReducerInterface } from '../../types/AuthReducerTypes'

const initialState: AuthReducerInterface = {
    email: null,
    login: null,
    firstName: null,
    lastName: null,
    role: null
}
export const authReducer = (state = initialState, action: any) => {
    switch(action.type) {
        case 'CREATE_USER':
            return state
        case 'SET_USER':
            return state
        default:
            return state  
    }
}