import './App.scss'
import type { DataReducerInterface } from './types/DataReducerTypes'
import { supabase } from './database/supabase'
import { GET_LIBRARIES, GET_FOLDERS, GET_PAGES, SET_SELECTED_LIBRARY } from './store/actions/DataActions'
import { useEffect } from 'react'
import { useParams, useLocation } from 'react-router'
import { useSelector, useDispatch } from 'react-redux'
import { Outlet } from 'react-router'
import { DataContextProvider } from './contexts/DataContext'

export function App() {
  const { id } = useParams()
  const { pathname } = useLocation()
  const selectedLibrary = useSelector((state: DataReducerInterface) => state.dataReducer.selectedLibrary)
  const libraries = useSelector((state: DataReducerInterface) => state.dataReducer.libraries)
  const dispatch = useDispatch()

  const getCurrentUser = async (): Promise<void> => {
    const { data } = await supabase.auth.getUser()
    console.log(data.user?.id);
    
  }

  useEffect(() => {
    getCurrentUser()
  }, [])

  useEffect(() => {
    dispatch(GET_LIBRARIES())
  }, [])

  useEffect(() => {
    if (libraries) {
      //определение типа сущности из полного пути строки браузера
      const pathType = pathname.split('/')[2]
      if (pathType === 'page') {
        const getPage = async () => {
          const { data: page } = await supabase.from('pages').select().eq('id', id).single()
          const findLibrary = libraries?.find((library) => library.id === page.data.libraryID)
          if (findLibrary) {
              dispatch(SET_SELECTED_LIBRARY(findLibrary))
              dispatch({type: 'SET_SELECTED_NODE', payload: page})
          } else {
            //что делать если в массиве доступных библиотек пользователя нет той к которой принадлежит искомая страница
          }
        }
        getPage()
      } else if (pathType === 'folder') {
        console.log("прописать логику для папки");
      }
    }
  }, [id, libraries])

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