import './AppNotAccess.scss'

export function AppNotAccess() {
    return (
        <div className='not-access-wrapper'>
            <img src="/src/assets/NotAccess.gif" alt="Нет доступа к бибилиотеке" />
            <p>Страница принадлежит библиотеке к которой нет доступа.</p>
        </div> 
    )   
}