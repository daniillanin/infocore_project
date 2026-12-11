import './ViewMain.scss'
import type { DataReducerInterface } from '../../types/DataReducerTypes'
import { useSelector } from 'react-redux'
import AppNavbar from "../../components/AppNavbar/AppNavbar"
import { AppTree } from "../../components/AppTree/AppTree"
import { AppFooter } from '../../components/AppFooter/AppFooter'
import { AppStructure } from "../../components/AppSrtucture/AppSrtucture"
import { AppPage } from '../../components/AppPage/AppPage'

export function ViewMain() {
    const selectedNode = useSelector((state: DataReducerInterface) => state.dataReducer.selectedNode)

    const showNode = () => {
        switch (selectedNode?.data?.type) {
            case 'folder':
                return <AppStructure/>
            case 'page':
                return <AppPage/>
            default:
                return <p>прописать компонент заглушки</p>  
        }
    }
    return (
        <div className='viewmain-wrapper'>
            <AppNavbar/>
            <div className='viewmain-wrapper-main'>
                <AppTree/>
                <div className='viewmain-content'>
                    {showNode()}
                </div>
            </div>
            <AppFooter />
        </div>
    )
}