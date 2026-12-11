import { createStore, compose, applyMiddleware, combineReducers } from 'redux'
import { thunk } from 'redux-thunk'
import { dataReducer } from './reducers/DataReducer'
import { authReducer } from './reducers/AuthReducer'

export const store = createStore(
    combineReducers({dataReducer, authReducer}),
    compose (
        applyMiddleware(thunk),
        window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    )
)