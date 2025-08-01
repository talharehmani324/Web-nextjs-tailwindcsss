import React from 'react'
import Image from 'next/image'
import { CloudProviders } from "@/components/shared/data";
import WorkFlow from "../../../../public/assets/dashboard.svg";
import topLeft from "../../../../public/assets/top-left.svg";
import CardComponent from "@/components/shared/components/CardComponent";

const SecurityCoverageSection = () => {
  return (
    <section>
      <div className='lg:block hidden lg:relative'>
        <Image src={topLeft} alt='top-Left' className='lg:absolute lg:top-0 lg:right-0' />
      </div>
      <div className='grid sm:grid-cols-1 w-auto p-10 bg-inariam-light-white'>
        <div className='text-center lg:pt-10'>
          <h2
            className='mx-auto font-semibold p-2 text-sm  bg-inariam-label-background rounded-md h-[33px] w-[125px]'>INTEGRATION</h2>
          <h2 className='p-2 font-bold text-4xl leading-tight lg:mx-72'>Extend your identity security coverage</h2>
          <p className='lg:px-64  text-inariam-text-gray text-md'>Explore case studies highlighting successful Inariam
            implementations. From startups to enterprises, see how businesses across various industries have benefited
            from our solution. (dummy content)</p>
        </div>
        <div className='md:grid md:grid-cols-3 lg:hidden mx-auto'>
          {
            CloudProviders.map((provider, index: number) => (
              <div key={index}>
                <CardComponent {...provider} />
              </div>
            ))
          }
        </div>
        <div className='hidden lg:block lg:p-10'>
          <Image src={WorkFlow} alt='cloud' height={834} width={1304} className='p-10' />
        </div>
      </div>
    </section>
  )
}


export default SecurityCoverageSection