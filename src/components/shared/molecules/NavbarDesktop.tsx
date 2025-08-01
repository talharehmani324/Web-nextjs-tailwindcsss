"use client"
import Link from 'next/link'
import React, { useState } from 'react'

// Custom Imports
import MegaMenu from './MegaMenu';
import { ChevronUpIcon } from "@/components/icons/header/chevron-up";
import { ChevronDownIcon } from "@/components/icons/header/chevron-down";

const NavbarDesktop = () => {
  const [isOpen, setOpen] = useState(false)
  const [isSolutionSubMenuOpen, setIsSolutionSubMenuOpen] = useState(false);
  const [isProductsSubMenuOpen, setIsProductsSubMenuOpen] = useState(false);
  const [isResourcesSubMenuOpen, setIsResourcesSubMenuOpen] = useState(false);
  const toggleSolutionSubMenu = () => {
    setIsSolutionSubMenuOpen(!isSolutionSubMenuOpen);
    setIsProductsSubMenuOpen(false);
    setIsResourcesSubMenuOpen(false);
  };
  const toggleResourcesSubMenu = () => {
    setIsResourcesSubMenuOpen(!isResourcesSubMenuOpen);
    setIsSolutionSubMenuOpen(false);
    setIsProductsSubMenuOpen(false);

  };
  const toggleProductsSubMenu = () => {
    setIsProductsSubMenuOpen(!isProductsSubMenuOpen);
    setIsSolutionSubMenuOpen(false);
    setIsResourcesSubMenuOpen(false);
  };
  const toggleMenu = () => {
    setOpen(!isOpen);
    setIsSolutionSubMenuOpen(false);
    setIsProductsSubMenuOpen(false);
    setIsResourcesSubMenuOpen(false);
  };

  return (
    <div className='hidden lg:grid lg:grid-cols-5 mx-auto w-[595px] h-[24px] justify-items-center '>
      <Link href="/" className=''>Platform </Link>
      <Link href="/" className='flex flex-reverse' onClick={toggleProductsSubMenu}>
        Products
        <span className={''}>
                                 {isProductsSubMenuOpen ?
                                   <ChevronUpIcon width={24} height={24} /> :
                                   <ChevronDownIcon width={24} height={24} />
                                 }
                            </span>
        <div className='absolute z-10 left-1 top-14'>
          {isProductsSubMenuOpen && < MegaMenu />}

        </div>
      </Link>
      <Link href="/" className='flex flex-reverse' onClick={toggleSolutionSubMenu}>
        Solution
        <span className={''}>
                                 {isSolutionSubMenuOpen ?
                                   <ChevronUpIcon width={24} height={24} /> :
                                   <ChevronDownIcon width={24} height={24} />
                                 }
                            </span>
        <div className='absolute z-10 left-1 top-14'>
          {isSolutionSubMenuOpen && < MegaMenu />}

        </div>
      </Link>
      <Link href="/" className='flex flex-reverse' onClick={toggleResourcesSubMenu}>
        Resources
        <span className={''}>
                                 {isResourcesSubMenuOpen ?
                                   <ChevronUpIcon width={24} height={24} /> :
                                   <ChevronDownIcon width={24} height={24} />
                                 }
                            </span>
        <div className='absolute z-10 left-1 top-14'>
          {isResourcesSubMenuOpen && < MegaMenu />}

        </div>
      </Link>
      <Link href="/" className=' '>Contact Us </Link>
    </div>
  )
}

export default NavbarDesktop