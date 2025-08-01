import Image from 'next/image'
import React from 'react'
import NewsLetterSectionImage from "../../../../public/assets/newsletter-section-image.svg";
const NewsLetterSection = () => {
	return (
		<div>
			<div className='mx-auto items-center my-auto w-auto  h-[250px] p-24 lg:px-44 '>
				<div className='bg-white rounded-2xl p-10 border sm:h-auto w-auto lg:h-[371px] z-10 relative lg:flex lg:justify-between lg:px-24'>
					<div className=' p-5 pt-11'>
						<h1 className='text-4xl font-bold text-black'>Newsletter</h1>
						<p className='text-inariam-news-letter-background py-7'>Over 25.000 peoples have subscribe, now it’s your turn!</p>
						<form action="" className=' space-x-2'>
							<input type="text" placeholder='Your Email' className='rounded-lg border p-3 lg:px-9 ' />
							<button className='bg-orange-500 rounded-lg p-3 my-3 text-white'>Subscribe</button>
						</form>
					</div>
					<div className='hidden lg:block md:hidden'>
						<Image src={NewsLetterSectionImage} alt='newsLetter Image' />
					</div>
				</div>


			</div>
			<div className=' bg-slate-800 w-auto mt[-170px] h-72'>
				Class
			</div>

		</div>
	)
}

export default NewsLetterSection