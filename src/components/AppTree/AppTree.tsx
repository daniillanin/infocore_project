import './AppTree.scss'
import type { TreeNode } from 'primereact/treenode'
import type { DataReducerInterface } from '../../types/DataReducerTypes'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { Tree } from 'primereact/tree'

export function AppTree() {
    // const [ structure, setStructure ] = useState<TreeNode[]>([])
    // const [ selectedKey, setSelectedKey ] = useState<string | null>(null)
    const folders = useSelector((state: DataReducerInterface) => state.dataReducer.folders)
    const pages = useSelector((state: DataReducerInterface) => state.dataReducer.pages)
    const structure = useSelector((state: DataReducerInterface) => state.dataReducer.structure)
    const selectedKey = useSelector((state: DataReducerInterface) => state.dataReducer.selectedKeyTree)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        if (folders && pages) {
            const cloneFolders: TreeNode[] = structuredClone(folders)
            const clonePages: TreeNode[] = structuredClone(pages)
            //распределение страниц по папкам
            clonePages.forEach((page) => {
                const parent = page.data?.parentFolderID ? cloneFolders.find((folder) => folder.id === page.data.parentFolderID) : undefined
                parent ? parent.children?.push(page) : cloneFolders.push(page)
            })
            //распределение вложенности папок по структуре
            const foldersMap = new Map<string, TreeNode>()
            cloneFolders?.forEach((folder) => foldersMap.set(folder.id!, folder))
            const completeStructure: TreeNode[] = []
            cloneFolders?.forEach((item) => {
                if (item.data.type === "folder") {
                    const parent = item.data.parentFolderID ? foldersMap.get(item.data.parentFolderID) : undefined
                    parent ? parent.children?.unshift(item) : completeStructure.push(item)
                } else if (item.data.type === "page") {
                    completeStructure.push(item)
                }
            })
            // setStructure(completeStructure)
            dispatch({type: 'SET_STRUCTURE', payload: completeStructure})
        }
    }, [folders, pages])

    return (
        <>
        <Tree
            value={structure}
            selectionMode="single"
            selectionKeys={selectedKey}
            onSelectionChange={(e) => dispatch({type: 'SET_SELECTED_KEY_TREE', payload: e.value})}
            onSelect={(e) => {
                dispatch({type: 'SET_SELECTED_NODE', payload: e.node})
                    if (e.node.data.type === 'page') {
                        navigate(`page/${e.node.id}`)
                    } else if (e.node.data.type === 'folder') {
                        navigate(`folder/${e.node.id}`)
                    }
                }
            }
            onUnselect={() => dispatch({type: 'SET_SELECTED_NODE', payload: null})}
            filter
            filterMode="lenient"
            filterPlaceholder="Поиск"
            emptyMessage="Ничего не найдено"
            className='tree'
        />
        {/* <button onClick={() => dispatch({type: 'SET_SELECTED_KEY_TREE', payload: "43c31305-251d-4ce7-bf74-ffb130f86b72"})}>TEST</button> */}
        </>
        
    )
}