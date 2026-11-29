import './AppSrtucture.scss'
import type { DataReducerInterface } from '../../types/DataReducerTypes'
import type { TreeNode } from 'primereact/treenode'
import { MOVE_ITEM, DELETE_ITEM } from '../../store/actions/DataActions'
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { AppModal } from '../AppModal/AppModal'
import { AppTreeMove } from '../AppTreeMove/AppTreeMove'
import { Button } from 'primereact/button'

export function AppStructure() {
    const [ visibleModal, setVisibleModal ] = useState(false)
    const [ structure, setStructure ] = useState<TreeNode[]>([])
    const selectedNode = useSelector((state: DataReducerInterface) => state.selectedNode)
    const dispatch = useDispatch()

    const showStructure = () => {
        return (
            structure.map((item) => {
                if (item.children.length > 0) {
                    return (
                        <div className='structure-folder' key={item.id}>
                            <h1>{item.label}</h1>
                            <div className='structure-pages-wrapper'>
                                {item.children.map((child) => {
                                return (
                                    <div className='structure-page' key={child.id}>
                                        {child.label}
                                    </div>
                                )
                            })}
                            </div>
                        </div>
                    )
                } else {
                    return (
                        <div className='structure-folder' key={item.id}>
                            {item.label}
                        </div>
                    )
                }    
            })
        )  
    }

    useEffect(() => {
        const completeStructure = []
        const traverse = (node) => {
            if (node.data?.type === 'folder') {
                const pagesFolder = (node.children || []).filter((child) => child.data?.type === 'page')
                completeStructure.push({...node, children: pagesFolder})
            }
            if (Array.isArray(node.children)) {
                node.children.forEach(traverse)
            }
        }
        traverse(selectedNode)
        setStructure(completeStructure)
    }, [selectedNode])

    return (
        <>
            <div className='structure-wrapper'>
                {showStructure()}
            </div>
            <div className='structure-buttons-wrapper'>
                <Button size="small" icon="pi pi-reply" onClick={() => setVisibleModal(true)}/>
                <Button size="small" icon="pi pi-trash" severity="danger" onClick={() => dispatch(DELETE_ITEM())}/>
            </div>
            <AppModal
                titleModal='Выберите папку для перемещения'
                visibleModal={visibleModal}
                setVisibleModal={setVisibleModal}
                onSaveButton={() => dispatch(MOVE_ITEM())}>
                <AppTreeMove/>
            </AppModal>
        </>
    )
}