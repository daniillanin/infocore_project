import './AppPage.scss'
import type { DataReducerInterface } from '../../types/DataReducerTypes'
import { MOVE_ITEM, DELETE_ITEM } from '../../store/actions/DataActions'
import { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { supabase } from '../../database/supabase'
import { Button } from 'primereact/button'
import { Toast } from 'primereact/toast'
import { AppEditor } from '../AppEditor/AppEditor'
import { AppModal } from '../AppModal/AppModal'
import { AppTreeMove } from '../AppTreeMove/AppTreeMove'

export function AppPage() {
    const [ inputTitilePage, setInputTitilePage ] = useState('')
    const [ visibleModalMovePage, setVisibleModalMovePage ] = useState(false)
    const [ visibleModalEditTitlePage, setVisibleModalEditTitlePage ] = useState(false)
    const selectedNode = useSelector((state: DataReducerInterface) => state.dataReducer.selectedNode)
    const pages = useSelector((state: DataReducerInterface) => state.dataReducer.pages)
    const dispatch = useDispatch()
    const toast = useRef(null)

    const setContent = (newValue: string): void => {  
        const updateDataNode = {...selectedNode?.data, content: newValue}
        dispatch({type: 'SET_SELECTED_NODE_DATA', payload: updateDataNode})
    }
    const saveEdit = async () => {
        const { error } = await supabase.from("pages").update({'data': selectedNode?.data}).eq('id', selectedNode?.id)
        if (!error) {
            const refreshPages = pages?.map((page) => page.id === selectedNode?.id ? selectedNode : page)
            dispatch({type: 'SET_PAGES', payload: refreshPages})
            toast.current.show({ severity: 'success', summary: 'Успешно', detail: 'Сохранено', life: 1500 })
        } else {
            toast.current.show({ severity: 'error', summary: 'Ошибка сохранения', detail: 'Попробуйте позже', life: 1500 })
        }
    }
    const saveEditTitle = async () => {
        const { error } = await supabase.from("pages").update({'label': inputTitilePage}).eq('id', selectedNode?.id)
        if (!error) {
            const refreshSelectedNode = {...selectedNode, label: inputTitilePage}
            const refreshPages = pages?.map((page) => page.id === selectedNode?.id ? {...page, label: inputTitilePage} : page)
            dispatch({type: 'SET_PAGES', payload: refreshPages})
            dispatch({type: 'SET_SELECTED_NODE', payload: refreshSelectedNode})
            toast.current.show({ severity: 'success', summary: 'Успешно', detail: 'Сохранено', life: 1500 })
        } else {
            toast.current.show({ severity: 'error', summary: 'Ошибка сохранения', detail: 'Попробуйте позже', life: 1500 })
        }
        setInputTitilePage("")
    }
    return (
        <>
            <div className='page-wrapper'> 
                <div className='page-header'>
                    <h1>{selectedNode?.label}</h1>
                </div>
                <div className='page-content'>{selectedNode ? <AppEditor content={selectedNode?.data.content} setContent={setContent}/> : ''}</div>
                <div className='page-footer'></div>
            </div>
            <div className='page-buttons-wrapper'>
                <Button size="small" icon="pi pi-save" severity="success" onClick={saveEdit}/>
                <Button size="small" icon="pi pi-reply" onClick={() => setVisibleModalMovePage(true)}/>
                <Button size="small" icon="pi pi-pencil" severity="secondary"
                    onClick={() => {
                        setInputTitilePage(selectedNode.label)
                        setVisibleModalEditTitlePage(true)
                    }}/>
                <Button size="small" icon="pi pi-trash" severity="danger" onClick={() => dispatch(DELETE_ITEM())}/>
            </div>
            <Toast ref={toast}/>
            <AppModal
                visibleModal={visibleModalMovePage}
                titleModal={'Выберите папку для перемещения'}
                setVisibleModal={setVisibleModalMovePage}
                onSaveButton={() => dispatch(MOVE_ITEM())}>
                <AppTreeMove/>
            </AppModal>
            <AppModal
                visibleModal={visibleModalEditTitlePage}
                titleModal={'Новое название страницы'}
                setVisibleModal={setVisibleModalEditTitlePage}
                onSaveButton={saveEditTitle}>
                <input type="text" value={inputTitilePage} onChange={(e) => setInputTitilePage(e.target.value)}/>
            </AppModal>
        </>
    )
}