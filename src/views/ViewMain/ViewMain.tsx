import './ViewMain.scss'
import { Outlet } from 'react-router'
import AppNavbar from "../../components/AppNavbar/AppNavbar"
import { AppTree } from "../../components/AppTree/AppTree"
import { AppFooter } from '../../components/AppFooter/AppFooter'

export function ViewMain() {
    return (
        <div className='viewmain-wrapper'>
            <AppNavbar/>
            <div className='viewmain-wrapper-main'>
                <AppTree/>
                <div className='viewmain-content'>
                    <Outlet/>
                </div>
            </div>
            <AppFooter />
        </div>
    )
}