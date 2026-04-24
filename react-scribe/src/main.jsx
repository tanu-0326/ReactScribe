import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {AddPost, Blog, EditPost, Home, Login, Post, SignUp, AboutUs, ContactUs, Privacy, Error, MyPost} from './pages'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthLayout } from './components/index.js'


const router = createBrowserRouter([
  {
    path: '/',
    element : <App />,
    children : [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/login',
        element: (
          <AuthLayout authentication={false} >
            <Login />
          </AuthLayout>
        )
      },
      {
        path: '/signup',
        element:  <SignUp />
      },
      {
        path: '/post/:slug',
        element: <Post />
      },
      {
        path: '/add-posts',
        element: (
          <AuthLayout authentication={true} >
            <AddPost />
          </AuthLayout>
        )
      },
      {
        path: '/blog',
        element: <Blog />
      },
      {
        path: '/edit-post/:slug',
        element: (
          <AuthLayout authentication={true} >
            <EditPost />
          </AuthLayout>
        )
      },
      {
        path: '/about',
        element: <AboutUs />
      },
      {
        path: '/contact',
        element: <ContactUs />
      },
      {
        path: '/privacy',
        element: <Privacy />
      },
      {
        path: '/my-posts',
        element: (
          <AuthLayout authentication={true}>
            <MyPost />
          </AuthLayout>
        )
      },
      {
        path: '*',
        element: <Error />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(

    <Provider store={store}>

      <RouterProvider router={router} />
      
    </Provider>

)
