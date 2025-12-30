import {NavLink, Outlet} from 'react-router-dom'
import "../styles/index.css"

function RootLayout (){
    return (
        <>
        <NavLink className={({isActive, isPending}) => isActive ? "active" : isPending ? "pending" : ""} to='/' style={{
            marginRight: "5px",
          }}>Home</NavLink>
         | 
         <NavLink className={({isActive, isPending}) => isActive ? "active" : isPending ? "pending" : ""} to='/about' style={{
            marginRight: "5px",
          }}>About</NavLink>
          | 
          <NavLink className={({isActive, isPending}) => isActive ? "active" : isPending ? "pending" : ""} to='/blog' style={{
            marginRight: "5px",
          }}>Blog</NavLink>
        
        <br />
        <Outlet />
        </>
    )
}

export default RootLayout;