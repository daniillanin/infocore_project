import './main.scss'
import 'primeicons/primeicons.css'
import "primereact/resources/themes/lara-light-cyan/theme.css"
import { UPDATE_USER } from './store/actions/AuthActions.ts'
import { supabase } from './database/supabase.ts'
import { createRoot } from 'react-dom/client'
import { Provider} from 'react-redux'
import { store } from './store/store'
import { createBrowserRouter, Navigate, redirect } from 'react-router'
import { RouterProvider } from 'react-router'
import { App } from './App.tsx'
import { ViewMain } from './views/ViewMain/ViewMain.tsx'
import { ViewLogin } from './views/ViewLogin/ViewLogin.tsx'
import { PrimeReactProvider } from 'primereact/api'
import { AppPage } from './components/AppPage/AppPage.tsx'
import { AppStructure } from './components/AppSrtucture/AppSrtucture.tsx'
import { AppNotFound } from './components/AppNotFound/AppNotFound.tsx'
import { AppNotAccess } from './components/AppNotAccess/AppNotAccess.tsx'

const requireAuth = async (): Promise<Response | null> => {
  const { data } = await supabase.auth.getUser()
  if (data.user) {
    store.dispatch(UPDATE_USER(data.user.id))
    return null //разрешенный переход
  } else {
    return redirect('/login')
  }
}
const loginWithAuth = async (request): Promise<Response | null> => {
  const { data } = await supabase.auth.getUser()
  const pathname = new URL(request.url).pathname
  if (data.user && pathname === '/login') {
    return redirect('/main')
  } else {
    return null //разрешенный переход
  }
}

 export const router = createBrowserRouter([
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
        loader: requireAuth,
        Component: ViewMain,
        children: [
          {
            path: 'start',
            element: <div>прописать компонент без выбора папок и страниц</div>,
          },
          {
            path: 'page/:id',
            Component: AppPage,
          },
          {
            path: 'folder/:id',
            Component: AppStructure,
          },
          {
            path: 'notfound',
            Component: AppNotFound,
          },
          {
            path: 'notaccess',
            Component: AppNotAccess,
          }
        ]
      },
      {
        path: 'login',
        loader: ({ request, params }) => loginWithAuth(request),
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