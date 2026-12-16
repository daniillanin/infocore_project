import './AppSidebar.scss'
import type { AppSidebarPropInterface } from './AppSidebarTypes'
import { CREATE_PAGE, CREATE_FOLDER, CREATE_LIBRARY } from '../../store/actions/DataActions'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Sidebar } from 'primereact/sidebar'
import { Button } from 'primereact/button'
import { AppConfirm } from '../AppConfirm/AppConfirm'
import { supabase } from '../../database/supabase'

export default function AppSidebar({visible, setVisible}: AppSidebarPropInterface) {
    const [ visibleConfirm, setVisibleConfirm ] = useState(false)
    const dispatch = useDispatch()

    const singOutUser = async () => {
        const { error } = await supabase.auth.signOut()
        if (error) {
            console.log('Ошибка выхода пользователя')            
        }
    }

    return (
        <>
            <Sidebar visible={visible} position="right" onHide={() => setVisible(false)}>
                <div className='sidebar-wrapper'>
                    <Button onClick={() => {dispatch(CREATE_LIBRARY())}} disabled>Создать библиотеку</Button>
                    <Button onClick={() => {dispatch(CREATE_PAGE())}}>Создать страницу</Button>
                    <Button onClick={() => {setVisibleConfirm(true)}}>Создать папку</Button>
                    <Button onClick={() => singOutUser()}>Выйти</Button>
                    {/* добавить кнопки перехода в избранное, архив, изменения профиля, выхода */}
                </div>
            </Sidebar>
            <AppConfirm
                visibleConfirm={visibleConfirm}
                setVisibleConfirm={setVisibleConfirm}
                titleConfirm='Создать папку?'
                onSaveButton={() => dispatch(CREATE_FOLDER())}>
            </AppConfirm>
        </>
    )
}