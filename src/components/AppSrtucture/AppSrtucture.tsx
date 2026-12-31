import './AppSrtucture.scss'
import type { DataReducerInterface } from '../../types/DataReducerTypes'
import type { TreeNode } from 'primereact/treenode'
import { MOVE_ITEM, DELETE_ITEM } from '../../store/actions/DataActions'
import { supabase } from '../../database/supabase'
import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router'
import { useSelector, useDispatch } from 'react-redux'
import { AppModal } from '../AppModal/AppModal'
import { AppTreeMove } from '../AppTreeMove/AppTreeMove'
import { Button } from 'primereact/button'
import { Toast } from 'primereact/toast'

export function AppStructure() {
    const [ inputTitleFolder, setInputTitleFolder ] = useState('')
    const [ structure, setStructure ] = useState<TreeNode[]>([])
    const [ visibleModalMoveFolder, setVisibleModalMoveFolder ] = useState(false)
    const [ visibleModalEditTitleFolder, setVisibleModalEditTitleFolder ] = useState(false)
    const selectedNode = useSelector((state: DataReducerInterface) => state.dataReducer.selectedNode)
    const folders = useSelector((state: DataReducerInterface) => state.dataReducer.folders)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const toast = useRef(null)

    const showStructure = () => {
        return (
            structure.map((item) => {
                if (item.children.length > 0) {
                    return (
                        <div className='structure-folder' key={item.id}>
                            <h2>{item.label}</h2>
                            <div className='structure-pages-wrapper'>
                                {item.children.map((child) => {
                                return (
                                    <div className='structure-page' key={child.id}>
                                        <div onClick={() => navigate(`/main/page/${child.id}`)}>{child.label}</div>
                                    </div>
                                )
                            })}
                            </div>
                        </div>
                    )
                } else {
                    return (
                        <div className='structure-folder' key={item.id}>
                            <h2>{item.label}</h2>
                        </div>
                    )
                }    
            })
        )  
    }
    const saveEditTitleFolder = async () => {
        const { error } = await supabase.from("folders").update({'label': inputTitleFolder}).eq('id', selectedNode?.id)
        if (!error) {
            const refreshSelectedNode = {...selectedNode, label: inputTitleFolder}
            const refreshFolders = folders?.map((folder) => folder.id === selectedNode?.id ? {...folder, label: inputTitleFolder} : folder)
            dispatch({type: 'SET_FOLDERS', payload: refreshFolders})
            dispatch({type: 'SET_SELECTED_NODE', payload: refreshSelectedNode})
            toast.current.show({ severity: 'success', summary: 'Успешно', detail: 'Сохранено', life: 1500 })
        } else {
            toast.current.show({ severity: 'error', summary: 'Ошибка сохранения', detail: 'Попробуйте позже', life: 1500 })
        }
        setInputTitleFolder("")
    }

    useEffect(() => {
        if (selectedNode) {
            const completeStructure: TreeNode[] = []
            const traverse = (node: TreeNode) => {
                if (node.data?.type === 'folder') {
                    const pagesFolder = (node.children || []).filter((child) => child.data?.type === 'page')
                    completeStructure.push({...node, children: pagesFolder})
                }
                if (Array.isArray(node.children)) {
                    node.children.forEach(traverse)
                }
            }
            traverse(selectedNode)
            setStructure(() => completeStructure)
        } else {
            // navigate('/main/start')
            setStructure(() => [])
        }
    }, [selectedNode])

    return (
        <>
            <div className='structure-wrapper'>
                {showStructure()}
            </div>
            <div className='structure-buttons-wrapper'>
                <Button size="small" icon="pi pi-reply" onClick={() => setVisibleModalMoveFolder(true)}/>
                    <Button size="small" icon="pi pi-pencil" severity="secondary"
                    onClick={() => {
                        setInputTitleFolder(selectedNode.label)
                        setVisibleModalEditTitleFolder(true)
                    }}
                    />
                <Button size="small" icon="pi pi-trash" severity="danger" onClick={() => dispatch(DELETE_ITEM())}/>
            </div>
            <Toast ref={toast}/>
            <AppModal
                titleModal='Выберите папку для перемещения'
                visibleModal={visibleModalMoveFolder}
                setVisibleModal={setVisibleModalMoveFolder}
                onSaveButton={() => dispatch(MOVE_ITEM())}>
                <AppTreeMove/>
            </AppModal>
            <AppModal
                visibleModal={visibleModalEditTitleFolder}
                titleModal={'Новое название папки'}
                setVisibleModal={setVisibleModalEditTitleFolder}
                onSaveButton={saveEditTitleFolder}>
                <input type="text" value={inputTitleFolder} onChange={(e) => setInputTitleFolder(e.target.value)}/>
            </AppModal>
        </>
    )
}