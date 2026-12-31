import './App.scss'
import type { DataReducerInterface } from './types/DataReducerTypes'
import type { AuthReducerInterface } from './types/AuthReducerTypes'
import type { Library } from './types/DataReducerTypes'
import type { TreeNode } from 'primereact/treenode'
import { supabase } from './database/supabase'
import { GET_LIBRARIES, GET_FOLDERS, GET_PAGES, SET_SELECTED_LIBRARY } from './store/actions/DataActions'
import { useEffect } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router'
import { useSelector, useDispatch } from 'react-redux'
import { Outlet } from 'react-router'
import { DataContextProvider } from './contexts/DataContext'

export function App() {
  const { id } = useParams()
  const { pathname } = useLocation()
  const currentUser = useSelector((state: AuthReducerInterface) => state.authReducer.currentUser)
  const selectedLibrary = useSelector((state: DataReducerInterface) => state.dataReducer.selectedLibrary)
  const libraries = useSelector((state: DataReducerInterface) => state.dataReducer.libraries)
  const structure = useSelector((state: DataReducerInterface) => state.dataReducer.structure)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    currentUser ? dispatch(GET_LIBRARIES(currentUser.libraries)) : null
  }, [currentUser])

  useEffect(() => {
    if (libraries) {
      //определение типа сущности из полного пути строки браузера
      const pathType = pathname.split('/')[2]
      if (pathType === 'page') {
        const getPage = async () => {
          const { data: page, error } = await supabase.from('pages').select().eq('id', id).single()
          if (!error) {
            const findLibrary = libraries?.find((library: Library) => library.id === page.data.libraryID)
            if (findLibrary) {
                dispatch(SET_SELECTED_LIBRARY(findLibrary))
                dispatch({type: 'SET_SELECTED_NODE', payload: page})
                dispatch({type: 'SET_SELECTED_KEY_TREE', payload: page.id})
            } else {
              //что делать если в массиве доступных библиотек пользователя нет той к которой принадлежит искомая страница
              console.log('показ заглушки')
            }
          } else {
            //что делать если нет сущности с введенным в браузерную строку id'шником
            navigate('/main/notfound')
          }
        }
        getPage()
      } else if (pathType === 'folder') {
        const getFolder = async () => {
          const { data: folder, error } = await supabase.from('folders').select().eq('id', id).single()
          if (!error) {
            const findLibrary = libraries?.find((library: Library) => library.id === folder.data.libraryID)
            if (findLibrary) {
                //здесь прописать логику сборки дерева от id'шника folder'а
                const findNodeById = (nodes, targetId): TreeNode | undefined => {
                  for (const node of nodes) {
                    if (node.id === targetId) {
                      return node
                    }
                    if (node.children && node.children.length > 0) {
                      const foundInChildren = findNodeById(node.children, targetId)
                      if (foundInChildren) {
                        return foundInChildren;
                      }
                    }
                  }
                  return undefined
                }
                dispatch(SET_SELECTED_LIBRARY(findLibrary))
                console.log('здесь в функции ниже при первом рендере в structure приходит null нужно добавить для этого проверку')
                const folderStructure = findNodeById(structure, id)
                dispatch({type: 'SET_SELECTED_NODE', payload: folderStructure})
                dispatch({type: 'SET_SELECTED_KEY_TREE', payload: folder.id})
            } else {
              //что делать если в массиве доступных библиотек пользователя нет той к которой принадлежит искомая папка
              console.log('показ заглушки')
            }
          } else {
            //что делать если нет сущности с введенным в браузерную строку id'шником
            navigate('/main/notfound')
          }
        }
        getFolder()
      }
    }
  }, [id, libraries, structure])

  useEffect(() => {
    if (selectedLibrary) {
      dispatch(GET_FOLDERS(selectedLibrary))
      dispatch(GET_PAGES(selectedLibrary))
    }
  }, [selectedLibrary])

  return (
    <DataContextProvider>
      <Outlet />
    </DataContextProvider>
  )
}