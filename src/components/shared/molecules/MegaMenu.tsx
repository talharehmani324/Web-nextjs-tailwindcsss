import React from 'react';
import { CloudIcon } from "@/components/icons/header/cloud";
import cloud from "../../assets/ShapeCloud.png"
import Image from 'next/image';

const MegaMenu = () => {
    return (
        <>
            <div className="text-inariam-header-text grid lg:grid-cols-3 sm:border-r-1 md:rounded-xl  lg:z-10 bg-inariam-megamenu-background p-6 md:w-2/3 m-auto">
                <div className="p-4 -space-y-15 gap-3 sm:w-[369px] sm:relative md:w-auto">
                    <Image src={cloud} alt='cloud' />
                    <h3 className='font-semibold pb-2'>Inariam Platform</h3>
                    <p className='text-sm pb-5'>It doesnt cost a fortune to move your work online in fact, its free! Starting from 5 GB of free storage.</p>
                    <a href="#" className="text-small font-semibold border p-2 border-spacing-4 rounded-lg">More about platform</a>
                    <hr className="h-px w-full m-auto my-8 bg-inariam-line border-0 dark:bg-gray-700"></hr>
                </div>
                <div className='p-1 md:border-r-1 md:border-l-1 md:border-inariam-line'>
                    <div className="p-2 pr-1 bg-inariam-line w-11/12 rounded-lg">
                        <h2 className='font-semibold pb-2'>Core Solutions</h2>
                        <p className='text-sm pb-5'>A multinational retailer faced significant challenges in.</p>
                    </div>
                    <div className='p-1 pt-3'>
                        <h2 className='font-semibold pb-2'> Core Solutions</h2>
                        <p className='text-sm pb-5'>A multinational retailer </p>
                    </div>
                </div>
                <div className="p-1">
                    <h2 className='font-semibold pb-2'>Core Solutions</h2>
                    <p className='text-sm pb-5'>A multinational retailer faced significant challenges <br />in managing its extensive inventory across multiple locations.</p>
                </div>
            </div>
        </>
    );
};

export default MegaMenu;
