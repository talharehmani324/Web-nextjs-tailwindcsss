import React from 'react'
import DiscoverPageVector from "../../../../public/assets/discover-page-vector.svg";
import DiscoverPageBottomVector from "../../../../public/assets/bottom-left-icon.svg";
import ArrowTopRightIcon from "../../../../public/assets/arrow-top-right.svg";
import Image from 'next/image';
import CardComponent from '../components/CardComponent';
import { DiscoverCards } from '../data';

const DiscoverCoreSection = () => {
  return (
    <div className='bg-inariam-discover-page-background lg:h-[890px]'>
      <Image src={DiscoverPageVector} alt='vector' className='absolute' />
      <div className='lg:px-36'>
        <div className='pt-14 p-5 '>
          <h1 className='font-semibold ml-5 p-2 text-sm  bg-inariam-label-background rounded-md  w-[135px]'>CORE
            SOLUTION</h1>
          <h2 className='text-5xl font-semibold p-5 leading-none'>Discover how experience and expertise can help</h2>
          <button className='bg-inariam-header-background rounded-2xl text-white px-4 py-2 ml-6 mt-6 '>More about
            <span className='font-semibold'> Main Features
              <Image src={ArrowTopRightIcon} alt='arrow' className=' inline-block ' />
            </span>
          </button>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-4 grid-cols-1 mx-auto px-5'>
          {
            DiscoverCards.map((box, index: number) => (
              <div key={index}>
                <CardComponent {...box} />
              </div>
            ))
          }
        </div>
      </div>
      <Image src={DiscoverPageBottomVector} alt='vector' className='absolute hidden lg:block lg:right-0' />

    </div>
  )
}

export default DiscoverCoreSection