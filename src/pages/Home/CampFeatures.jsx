import {
	BlobOne,
	BlobEight,
	BlobFive,
	BlobFour,
	BlobNine,
	BlobSeven,
	BlobSix,
	BlobThree,
	BlobTwo,
	BlobTen,
} from './Blobs';
import B1 from './Assets/B1.svg';
import B2 from './Assets/B2.svg';
import B3 from './Assets/B3.svg';
import B4 from './Assets/B4.svg';
import B5 from './Assets/B5.svg';
import B6 from './Assets/B6.svg';
import B7 from './Assets/B7.svg';
import B8 from './Assets/B8.svg';
import B9 from './Assets/B9.svg';
import B10 from './Assets/B10.svg';
import { useCms } from '../../lib/useCms';
import { BENEFITS_QUERY, mergeCards } from '../../lib/benefitCards';
export default function CampFeatures() {
	const c = mergeCards(useCms(BENEFITS_QUERY));
	return (
		<section className=' w-full space-y-[70px]'>
			<div className='w-full  space-x-[86px]  flex justify-center '>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className=' mb-4'>
						{/* SVG blob background */}
						<div className={`absolute top-[90px]  right-0   -z-10 opacity-80`}>
							{BlobOne}
						</div>
						<img
							src={B1}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[0].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[0].title2}</span>
					</div>

					<p className="max-w-[252px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[0].text}</p>
				</div>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className=' mb-4'>
						{/* SVG blob background */}
						<div
							className={`absolute top-[90px]  right-[20px]   -z-10 opacity-80`}>
							{BlobTwo}
						</div>
						<img
							src={B2}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[1].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[1].title2}</span>
					</div>

					<p className="max-w-[217.081px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[1].text}</p>
				</div>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className=' mb-4'>
						{/* SVG blob background */}
						<div className={`absolute bottom-10  right-0   -z-10 opacity-80`}>
							{BlobThree}
						</div>
						<img
							src={B3}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[2].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[2].title2}</span>
					</div>

					<p className="max-w-[217.081px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[2].text}</p>
				</div>
			</div>
			<div className='w-full space-x-[55px]   flex justify-center '>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className='  h-[121.942px]  '>
						{/* SVG blob background */}
						<div className={`absolute bottom-10  right-0   -z-10 opacity-80`}>
							{BlobFour}
						</div>
						<img
							src={B4}
							alt=''
						/>
					</div>
					<div className='w-[270.42px]    text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[3].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] w-full text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[3].title2}</span>
					</div>

					<p className="max-w-[216.37px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[3].text}</p>
				</div>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className='  h-[121.942px]  '>
						{/* SVG blob background */}
						<div
							className={`absolute top-[110px]  right-[30px]   -z-10 opacity-80`}>
							{BlobFive}
						</div>
						<img
							src={B5}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[4].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[4].title2}</span>
					</div>

					<p className="max-w-[216.37px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[4].text}</p>
				</div>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className='  h-[121.942px]  '>
						{/* SVG blob background */}
						<div className={`absolute top-[110px]  right-0   -z-10 opacity-80`}>
							{BlobSix}
						</div>
						<img
							src={B6}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[5].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[5].title2}</span>
					</div>

					<p className="max-w-[216.37px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[5].text}</p>
				</div>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className='  h-[121.942px]  '>
						{/* SVG blob background */}
						<div className={`absolute top-[110px]  right-0   -z-10 opacity-80`}>
							{BlobTen}
						</div>
						<img
							src={B10}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[6].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[6].title2}</span>
					</div>

					<p className="max-w-[216.37px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[6].text}</p>
				</div>
			</div>
			<div className='w-full  space-x-[86px]  flex justify-center '>
				<div className='relative  space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className='h-[145.93px] mb-4'>
						{/* SVG blob background */}
						<div
							className={`absolute top-[50px]  right-[10px]  -z-10 opacity-80`}>
							{BlobSeven}
						</div>
						<img
							src={B7}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[7].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[7].title2}</span>
					</div>

					<p className="max-w-[231px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[7].text}</p>
				</div>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className='h-[145.93px] mb-4'>
						{/* SVG blob background */}
						<div className={`absolute top-14  right-[10px]   -z-10 opacity-80`}>
							{BlobTwo}
						</div>
						<img
							src={B8}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[8].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[8].title2}</span>
					</div>

					<p className="max-w-[237px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[8].text}</p>
				</div>
				<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
					<div className='h-[145.93px] mb-4'>
						{/* SVG blob background */}
						<div className={`absolute top-[65px]  right-0   -z-10 opacity-80`}>
							{BlobThree}
						</div>
						<img
							src={B9}
							alt=''
						/>
					</div>
					<div className='max-w-[211.42px]  text-center justify-center'>
						<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{c[9].title1}</span>{' '}
						<br />
						<span class="text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">{c[9].title2}</span>
					</div>

					<p className="max-w-[216.37px] text-[#004AAD] min-h-[48.08px] text-center justify-start  text-[15px] font-medium font-['Montserrat'] leading-[25px]">{c[9].text}</p>
				</div>
			</div>
		</section>
	);
}
