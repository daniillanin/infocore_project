import './AppSrtucture.scss'
import type { DataReducerInterface } from '../../types/DataReducerTypes'
import { MOVE_ITEM, DELETE_ITEM } from '../../store/actions/DataActions'
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { AppModal } from '../AppModal/AppModal'
import { AppTreeMove } from '../AppTreeMove/AppTreeMove'

export function AppStructure() {
    const [structure, setStructure] = useState([])
    const selectedNode = useSelector((state: DataReducerInterface) => state.selectedNode)
    const dispatch = useDispatch()
    const [ visibleModal, setVisibleModal ] = useState(false)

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

    useEffect(() => {
        console.log(selectedNode)
        console.log(structure)
    }, [selectedNode])

    return (
        <>
            <button onClick={() => dispatch(DELETE_ITEM())}>Удалить папку</button>
            <button onClick={() => setVisibleModal(true)}>Переместить папку</button>
            {/* прописать рендер структуры папок */}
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