import './main.scss'
import 'primeicons/primeicons.css'
import "primereact/resources/themes/lara-light-cyan/theme.css"
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router'
import { App } from './App.tsx'
import { ViewMain } from './views/ViewMain/ViewMain.tsx'
import { ViewLogin } from './views/ViewLogin/ViewLogin.tsx'
import { PrimeReactProvider } from 'primereact/api'
import { AppPage } from './components/AppPage/AppPage.tsx'
import { AppStructure } from './components/AppSrtucture/AppSrtucture.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [ 
      {
        index: true,
        element: <Navigate to="/main" replace />,
      },
      {
        path: 'main',
        Component: ViewMain,
        children: [
          {
            path: 'page/:id',
            Component: AppPage,
          },
          {
            path: 'folder/:id',
            Component: AppStructure,
          }
        ]
      },
      {
        path: 'login',
        Component: ViewLogin
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <PrimeReactProvider>
      <RouterProvider router={router} />
    </PrimeReactProvider> 
  </Provider>
)