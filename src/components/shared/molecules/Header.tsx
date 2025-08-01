"use client"
import Image from 'next/image'
import logo from '../../assets/Group 6356087.png'
import NavbarMobile from './NavbarMobile'
import ActionButton from './ActionButton'
import NavbarDesktop from './NavbarDesktop'


const NavbarWrapper = () => {
  return (
    <nav className=' bg-inariam-header-background text-inariam-header-text p-2 md:px-32 px-auto fixed w-full z-30 items-center'>
      <div className='container mx-auto flex justify-between items-center'>
        <a href="" className='text-2xl font-bold '>
          <Image src={logo} alt='logo' className='p-2' />
        </a>
        <NavbarMobile />
        <NavbarDesktop />
        <div className='hidden lg:block'>
          <ActionButton />
        </div>
      </div>
    </nav>
  )
}

export default NavbarWrapper