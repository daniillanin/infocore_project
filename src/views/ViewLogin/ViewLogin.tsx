import './ViewLogin.scss'
// import type { User } from '../../types/AuthReducerTypes'
import { CREATE_USER } from '../../store/actions/AuthActions'
import { useState } from 'react'
import { useDispatch } from 'react-redux'

export function ViewLogin() {
    // const [ user, setUser ] = useState<User | null>(null)
    const [ firstName, setFirstName ] = useState('')
    const [ lastName, setLastName ] = useState('')
    const [ email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')
    const dispatch = useDispatch()

    const createUser = (): void => {
        const userID = crypto.randomUUID()
        dispatch(CREATE_USER({
            email: email,
            firstName: firstName,
            lastName: lastName,
            password: password,
            role: 'user'
        }))
    }

    return (
        <>
            <label htmlFor="firstName">Имя</label>
            <input type="text" name="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
            <label htmlFor="lastName">Фамилия</label>
            <input type="text" name="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
            <label htmlFor="email">Email</label>
            <input type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            <label htmlFor="password">Пароль</label>
            <input type="text" name="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <button onClick={createUser}>Зарегистрироваться</button>
        </>
    )
}