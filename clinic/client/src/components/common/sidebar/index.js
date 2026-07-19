import React from 'react'
import { SidebarData } from '../../data/sidebar'
import "./sidebar.css"
function Sidebar() {

  const options = SidebarData;
  return (
    <div className='sidebar-container'>
      <div className='sidebar'>
        {options.map(option => {
          return <div className='sidebar-icon'>{option.icon}</div>
        })}
      </div>
    </div>
  )
}

export default Sidebar