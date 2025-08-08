import React from 'react'
import { Button } from '../ui/button'

function Header() {
  return (
    <div>
      <div className='p-3  shadow-sm flex  justify-between items-center px-5'>
        <img src='/logo.png' className="h-15 w-15 rounded-full shadow-lg animate-pulse" alt='logo'/>
        <div>
        <Button>Sign In</Button>
        </div>
        </div>
    </div>
  )
}

export default Header
