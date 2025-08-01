"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import MegaMenu from './MegaMenu';
import { HamburgerIcon } from '@/components/icons/header/hamburger'
import { CloseIcon } from "@/components/icons/header/close";
import { ChevronUpIcon } from "@/components/icons/header/chevron-up";
import { ChevronDownIcon } from "@/components/icons/header/chevron-down";
import ActionButton from './ActionButton';

const NavbarMobile = () => {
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
    }
  ;
  const toggleMenu = () => {
    setOpen(!isOpen);
    setIsSolutionSubMenuOpen(false);
    setIsProductsSubMenuOpen(false);
    setIsResourcesSubMenuOpen(false);
  };


  return (
    <div className='px-5 z-10 lg:hidden'>
      <button onClick={toggleMenu} className="text-white hover:text-white focus:outline-none focus:text-white">
        {!isOpen ? (
          <HamburgerIcon width={24} height={24} />
        ) : (
          <CloseIcon width={24} height={24} />
        )}
      </button>

      {
        isOpen ? (
          <div>
            {
              isOpen ? (
                <div
                  className='flex absolute top-[55px] font-semibold w-full px-[12px] py-[20px] gap-12 bg-inariam-megamenu-background left-0 flex-col'>

                  <Link href="/" className=''>Platform </Link>
                  <Link href="" onClick={toggleProductsSubMenu}>
                    Products
                    <span className={' float-right'}>
                      {isProductsSubMenuOpen ?
                        <ChevronUpIcon width={24} height={24} /> :
                        <ChevronDownIcon width={24} height={24} />
                      }
                    </span>
                    {isProductsSubMenuOpen && < MegaMenu />}
                  </Link>
                  <Link href="" onClick={toggleSolutionSubMenu}> Solutions


                    <span className={' float-right'}>
                      {isSolutionSubMenuOpen ?
                        <ChevronUpIcon width={24} height={24} /> :
                        <ChevronDownIcon width={24} height={24} />
                      }
                    </span>
                    {isSolutionSubMenuOpen && < MegaMenu />}


                  </Link>
                  <Link href="#" onClick={toggleResourcesSubMenu}> Resources

                    <span className={' float-right'}>
                      {isResourcesSubMenuOpen ?
                        <ChevronUpIcon width={24} height={24} /> :
                        <ChevronDownIcon width={24} height={24} />
                      }
                    </span>
                    {isResourcesSubMenuOpen && < MegaMenu />}
                  </Link>
                  <Link href="/">Contact Us</Link>
                  <ActionButton />
                </div>
              ) : (
                <div></div>
              )
            }
          </div>
        ) : (
          <div></div>
        )
      }
    </div>

  )
}

export default NavbarMobile