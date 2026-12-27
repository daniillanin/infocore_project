import type { User } from '../../types/AuthReducerTypes'
import { supabase } from '../../database/supabase'
import { router } from '../../main' 

export const CREATE_USER = ({ firstName, lastName, email, password }) => async (dispatch: any): Promise<void> => {
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
    })
    if (!error && data.user) {
        const newUser: User = {
            id: data.user.id,
            email: email,
            firstName: firstName,
            lastName: lastName,
            role: 'user',
            libraries: null
        }
        const { error } = await supabase.from('users').insert(newUser)
        if (!error) {
            dispatch({type: 'SET_CURRENT_USER', payload: newUser})
            router.navigate('/main')
        } else {
            console.log('Ошибка добавления пользователя в TableSupabase')
        }
    } else {
        console.log('Ошибка создания пользователя в AuthSupabase')
    } 
}

export const LOGIN_USER = ({ email, password }) => async (dispatch: any): Promise<void> => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    })
    if (!error) {
        const { data: currentUser, error } = await supabase.from('users').select().eq('id', data.user?.id).single()
        if (!error) {
            dispatch({type: 'SET_CURRENT_USER', payload: currentUser})
            router.navigate('/main')
        }
    }
}

export const UPDATE_USER = (id) => async (dispatch: any): Promise<void> => {
    const { data: currentUser, error } = await supabase.from('users').select().eq('id', id).single()
    if (!error) {
        dispatch({type: 'SET_CURRENT_USER', payload: currentUser})
    } 
}