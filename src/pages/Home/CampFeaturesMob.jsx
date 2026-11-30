import {
	BlobOneMb,
	BlobTwoMb,
	BlobThreeMb,
	BlobFiveMb,
	BlobFourMb,
	BlobSixMb,
	BlobSevenMb,
	BlobEightMb,
	BlobNineMb,
	BlobTenMb,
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
import { BENEFITS_QUERY, mergeCards, iconFor } from '../../lib/benefitCards';

const ICONS = [B1, B2, B3, B4, B5, B6, B10, B7, B8, B9];
export default function CampFeaturesMob() {
	const cards = mergeCards(useCms(BENEFITS_QUERY)).filter((c) => !c.hidden);
	const features = [
		{
			img: B1,
			blob: BlobOneMb,

			pos: '-right-[80px] top-[80.21px]',
		},
		{
			img: B2,
			blob: BlobTwoMb,
			pos: '-right-[50px] top-[80.21px]',
		},
		{
			img: B3,
			blob: BlobThreeMb,
			pos: '-right-[50px] top-[80.21px]',
		},
		{
			img: B4,
			blob: BlobFourMb,
			pos: '-right-[60px] top-[120.21px]',
		},
		{
			img: B5,
			blob: BlobFiveMb,
			pos: '-right-[10px] top-[120.21px]',
		},
		{
			img: B6,
			blob: BlobSixMb,
			pos: '-right-[10px] top-[80.21px]',
		},
		{
			img: B10,
			blob: BlobTenMb,
			pos: '-right-[10px] top-[60.21px]',
		},
		{
			img: B7,
			blob: BlobSevenMb,
			pos: '-right-[40px] top-[50px]',
		},
		{
			img: B8,
			blob: BlobEightMb,
			pos: '-right-[20px] top-[80px]',
		},
		{
			img: B9,
			blob: BlobNineMb,
			pos: '-right-[70px] top-[80px]',
		},
	].map((f, i) => (cards[i] ? { ...f, ...cards[i], icon: iconFor(cards[i], ICONS, i) } : null)).filter(Boolean);

	return (
		<section className='space-y-[70px]'>
			<div className='flex max-w-[325px] mx-auto w-full flex-col justify-center  '>
				{/* Left column */}
				<div className='flex flex-col  items-center flex-1 space-y-16'>
					{features.map((f, i) => (
						<article
							key={i}
							className='relative text-center flex flex-col items-center  w-full'>
							{/* image with blob bg */}
							<div className='mb-4 relative'>
								<div className={`absolute ${f?.pos} -z-10 opacity-80`}>
									{f.blob}
								</div>
								<img
									src={f.icon}
									alt=''
									draggable={false}
									className={f.iconUrl ? 'h-[108px] w-auto' : undefined}
								/>
							</div>

							{/* titles */}
							<div className='text-center'>
								<span className='block text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>
									{f.title1}
								</span>
								<span className="block text-[#004aad] text-[26.49px] font-normal font-['League_Spartan'] leading-8">
									{f.title2}
								</span>
							</div>

							{/* description */}
							<p className="mt-2 text-[#004AAD] text-[15px] leading-[25px] font-medium font-['Montserrat'] text-center">
								{f.text}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
