import React from 'react'
import DemoImageDesktop from '../../../../public/assets/Demo-image-Desktop.svg'
import DemoImage from '../../../../public/assets/Demo-image.svg'
import DemoArrow from '../../../../public/assets/Demo-Arrow.svg'
import Image from 'next/image'

const DemoSection = () => {
  return (
    <div className='bg-Demo-gradient lg:h-[22rem]'>
      <div className='lg:bg-Demo-frame bg-opacity-5 lg:grid lg:grid-cols-2 lg:px-40'>
        <div className='lg:hidden pt-10'>
          <Image src={DemoImage} alt='Demo-Image' className='mx-auto  lg:hidden' />
        </div>
        <div className='p-10 lg:w-[465px] lg:h-[235px]'>
          <h1 className='text-6xl font-semibold text-white'>Get Started Today!</h1>
          <p className='text-white py-5'>Ready to unlock your organizations full potential? Take the first step towards success with Inariam. Get started today and experience the difference!</p>
          <button className='p-2 rounded-lg bg-inariam-Demo-button text-white'>Apply for a Demo
            <Image src={DemoArrow} alt='Arrow' className=' inline-block' />
          </button>
        </div>
        <div className='hidden lg:block p-5'>
          <Image src={DemoImageDesktop} alt='Demo-Image' className='mx-auto hidden md:block' height={358} width={688} />

        </div>
      </div>
    </div>
  )
}

export default DemoSection