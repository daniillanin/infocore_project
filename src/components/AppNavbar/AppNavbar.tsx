import './AppNavbar.scss'
// import { dataContext } from '../../contexts/DataContext'
import type { DataReducerInterface } from '../../types/DataReducerTypes'
import { SET_SELECTED_LIBRARY, SET_SELECTED_NODE, SET_SELECTED_KEY_TREE } from '../../store/actions/DataActions'
import { Component } from 'react'
import { connect } from 'react-redux'
import { Navigate } from 'react-router'
import { Avatar } from 'primereact/avatar'
import { Dropdown } from 'primereact/dropdown'
import AppSidebar from '../AppSidebar/AppSidebar'

class AppNavbar extends Component {
    // static contextType = dataContext
    state = {
        visibleSidebar: false,
        redirectToStart: false
    }
    setVisibleSidebar = (value: boolean): void => {
            this.setState(() => ({
            visibleSidebar: value
        }))
    }
    componentDidUpdate(prevProps, prevState): void {
        if (this.state.redirectToStart) {
            this.setState({ redirectToStart: false })
            this.props.SET_SELECTED_NODE(null)
            this.props.SET_SELECTED_KEY_TREE(null)
        }
    }
    render() {
        if (this.state.redirectToStart) {
            return <Navigate to='/main/start' />
        }
        return (
            <div className='navbar-wrapper'>
                <img src="/src/assets/logo.png" alt="" />
                <Dropdown
                    value={this.props.selectedLibrary}
                    onChange={(e) => {
                        this.props.SET_SELECTED_LIBRARY(e.value)
                        this.setState({ redirectToStart: true })
                    }}
                    options={this.props.libraries}
                    optionLabel='name' 
                    placeholder='Выберите библиотеку'
                    className='navbar-dropdown'
                    checkmark={true}
                    highlightOnSelect={false}
                />
                <div className='navbar-wrapper-avatar'>
                    <Avatar image="/src/assets/IMG_3091.JPG" size="large" shape="circle" onClick={() => this.setVisibleSidebar(true)}/>
                    {/* <p>добавить инфо user</p> */}
                </div>
                <AppSidebar visible={this.state.visibleSidebar} setVisible={this.setVisibleSidebar}/>
            </div>
        ) 
    }
}

const mapStateToProps = (state: DataReducerInterface) => {
    return {
        libraries: state.dataReducer.libraries,
        selectedLibrary: state.dataReducer.selectedLibrary
    }
}
const mapDispatchToProps = {
  SET_SELECTED_LIBRARY,
  SET_SELECTED_NODE,
  SET_SELECTED_KEY_TREE
}

export default connect(mapStateToProps, mapDispatchToProps)(AppNavbar)