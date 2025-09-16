import { createStore, applyMiddleware, compose } from 'redux'
import thunk from 'redux-thunk'
import rootReducer from './reducers'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2'
import updateTicket from './middleware/updateTicket'
import deleteTicket from './middleware/deleteTicket'

const initialState = {}
const middleware = [thunk, updateTicket, deleteTicket]
const persistConfig = {
    key: 'root',
    storage: storage,
    stateReconciler: autoMergeLevel2
}
const pReducer = persistReducer(persistConfig, rootReducer)
const store = createStore(pReducer, initialState, 
    compose(
        applyMiddleware(...middleware),
        (window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__()) || compose
    )
)
const persistor = persistStore(store)

export { persistor, store }