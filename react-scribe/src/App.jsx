import { useEffect, useState } from 'react'
import {useDispatch} from 'react-redux'
import authStatus from './appwrite/auth.js'
import {login, logout} from './store/authSlice.js'
import {Header, Footer} from './components'
import { Outlet } from 'react-router-dom'

function App() {

  const [loading, setLoading] =  useState(false)
  const dispatch = useDispatch()


  useEffect(() => {
     authStatus.getCurrentUser()
    .then((userData) => {
     if(userData){
      const user = JSON.parse(JSON.stringify(userData))
      dispatch(login(user))
     }
     else{
      dispatch(logout())
     }

    })
    .finally( () => {
      setLoading(false)

    }
    )
  }, [])

  

  return !loading 
         ? (<div className='min-h-screen w-full flex flex-wrap'>
              <div className='w-full block lg:mt-5 lg:mb-4'>
                <Header />
                
                  <main className='lg:mt-5 mt-8'>
                    <Outlet />
                  </main>
                
                <Footer />
              </div>
           </div>)
         : <div>Server Error. Try again Later</div>
}

export default App
