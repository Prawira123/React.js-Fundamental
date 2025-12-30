import './App.css'
import {GlobalContext} from './context'
import {RouterProvider} from 'react-router-dom'
import {router} from './routes'

function App() {
  const user = {
    name: 'Erick'
  }


  return (
    <>
      <GlobalContext.Provider value={user}>
        <RouterProvider router={router} />
      </GlobalContext.Provider>
    </>
  )
}

export default App
