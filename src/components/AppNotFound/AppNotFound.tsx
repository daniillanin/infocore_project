import './AppNotFound.scss'

export function AppNotFound() {
    return (
        <div className='not-found-wrapper'>
            <img src="/src/assets/NotFound.gif" alt="Искомая страница не найдена" />
            <p>Страница не существует, была удалена или введен некорректный адрес.</p>
        </div> 
    )   
}