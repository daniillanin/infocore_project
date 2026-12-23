import './ViewLogin.scss'
import { CREATE_USER, LOGIN_USER } from '../../store/actions/AuthActions'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Button } from 'primereact/button'
import { Password } from 'primereact/password'
import { InputText } from 'primereact/inputtext'
import { IconField } from 'primereact/iconfield'
import { InputIcon } from 'primereact/inputicon'     

export function ViewLogin() {
    const [ loginInputView, setloginInputView ] = useState(true)
    const [ firstName, setFirstName ] = useState('')
    const [ lastName, setLastName ] = useState('')
    const [ email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')
    const dispatch = useDispatch()

    const loginUser = (): void => {
        dispatch(LOGIN_USER({
            email: email,
            password: password,
        }))
    }
    const createUser = (): void => {
        dispatch(CREATE_USER({
            email: email,
            firstName: firstName,
            lastName: lastName,
            password: password,
            role: 'user'
        }))
    }
    const loginOrRegistration = () => {
        if (loginInputView) {
            return (
                <>
                    <IconField iconPosition="right">
                        <InputIcon className="pi pi-user"/>
                        <InputText placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}/>
                    </IconField>
                    <Password placeholder='Пароль' toggleMask value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <Button className='viewlogin-button' onClick={loginUser}>Войти</Button>
                    <a onClick={() => setloginInputView((prev) => !prev)}>Регистрация</a>
                </>
            )
        } else {
            return (
                <>
                    <IconField iconPosition="right">
                        <InputIcon className="pi pi-user"/>
                        <InputText placeholder='Имя' value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
                    </IconField>
                    <IconField iconPosition="right">
                        <InputIcon className="pi pi-user"/>
                        <InputText placeholder='Фамилия' value={lastName} onChange={(e) => setLastName(e.target.value)}/>
                    </IconField>
                    <IconField iconPosition="right">
                        <InputIcon className="pi pi-user"/>
                        <InputText placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}/>
                    </IconField>
                    <Password placeholder='Пароль' toggleMask value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <Button className='viewlogin-button' onClick={createUser}>Зарегистрироваться</Button>
                    <a onClick={() => setloginInputView((prev) => !prev)}>Войти</a>
                </>
            )
        }
    }
    return (
        <div className='viewlogin-wrapper'>
            <div className="viewlogin-content">
                {loginOrRegistration()}
            </div>
        </div>
    )
}