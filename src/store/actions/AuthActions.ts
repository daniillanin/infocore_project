// import type { User } from '../../types/AuthReducerTypes'
import { supabase } from '../../database/supabase'

export const CREATE_USER = ({ firstName, lastName, email, password }) => async (dispatch: any): Promise<void> => {
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
    })
    if (!error) {
        const newUser = {
            id: data.user?.id,
            email: email,
            firstName: firstName,
            lastName: lastName,
            role: 'user'
        }
        const { error } = await supabase.from('users').insert(newUser)
        if (!error) {
            dispatch({type: 'CREATE_USER', payload: newUser})
        } else {
            console.log('Ошибка добавления пользователя в TableSupabase')
        }
    } else {
        console.log('Ошибка создания пользователя в AuthSupabase')
    } 
}