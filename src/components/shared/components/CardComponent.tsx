import Image from 'next/image'
import React from 'react'
import { CloudProviderType } from "@/components/shared/data";

const CardComponent: React.FC<CloudProviderType> = (props: CloudProviderType) => {
  return (
    <div className='p-2 pt-10 items-center'>
      <div className='border rounded-xl p-5 w-auto lg:min-h-fit overflow-hidden h-[320px] md:h-[400px] md:w-auto bg-white'>
        <Image src={props.icon} alt='icon' className='pt-10' />
        <h1 className='font-bold text-xl py-6'>{props.heading}</h1>
        <p className='text-inariam-text-gray pb-14'>{props.description}</p>
      </div>
    </div>
  )
}

export default CardComponent