"use client"
import React from 'react'
import { ArrowUpRightIcon } from "@/components/icons/header/arrowup-right";

const HeroComponent = () => {
  return (
    <div className="text-white text-left flex flex-col items-center justify-center p-4 h-[700px] bg-hero-pattern">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="lg:px-10 md:px-24 sm:px-8">
          <h1 className="font-bold text-center text-4xl md:text-5xl lg:text-6xl">
            Simplify Access Management for <span
            className="bg-gradient-to-r from-green-200 to-green-200 text-transparent bg-clip-text">Your Business</span>
          </h1>
          <p className="mt-4 text-center sm:text-lg md:text-xl lg:text-2xl">
            Simplifies complex IAM processes for enterprise clients by offering
            a centralized platform for managing authorization and enhanced visibility.
          </p>
          <button className="relative my-10 mx-8 lg:px-6 md:px-6 px-2 py-3 bg-orange-500 text-white rounded-lg
          flex justify-evenly">
            <span className="mr-1">Book a demo</span>
            <ArrowUpRightIcon width={24} height={24} />
          </button>
        </div>

        <div className="flex justify-center">
          <div className="relative w-6/12 sm:w-5/12 sm:h-48 md:w-5/12 md:h-64 lg:w-10/12 lg:h-96">
            <img src="img/lock.png" className="absolute -right-4 -top-4 w-10" />
            <img src="img/cog.png" className="absolute -bottom-4 -left-6 w-14 lg:hidden" />
            <img src="dashboard.png" className="w-full h-full" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroComponent