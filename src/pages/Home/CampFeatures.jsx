import {
	BlobOne,
	BlobFive,
	BlobFour,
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
import { BENEFITS_QUERY, mergeCards, iconFor } from '../../lib/benefitCards';

const ICONS = [B1, B2, B3, B4, B5, B6, B10, B7, B8, B9];

/**
 * Desktop layout: three rows of 3 / 4 / 3 slots. Each slot has its own default icon, blob
 * artwork and spacing (unchanged from the original design). The cards that are not hidden
 * in the CMS flow into the slots in order, so hiding a card closes the gap.
 */
const SLOTS = [
	{ wrap: 'mb-4', blobCls: 'absolute top-[90px] right-0 -z-10 opacity-80', blob: BlobOne, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[252px]' },
	{ wrap: 'mb-4', blobCls: 'absolute top-[90px] right-[20px] -z-10 opacity-80', blob: BlobTwo, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[217.081px]' },
	{ wrap: 'mb-4', blobCls: 'absolute bottom-10 right-0 -z-10 opacity-80', blob: BlobThree, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[217.081px]' },
	{ wrap: 'h-[121.942px]', blobCls: 'absolute bottom-10 right-0 -z-10 opacity-80', blob: BlobFour, titleWrap: 'w-[270.42px] text-center justify-center', title2Full: true, pCls: 'max-w-[216.37px]' },
	{ wrap: 'h-[121.942px]', blobCls: 'absolute top-[110px] right-[30px] -z-10 opacity-80', blob: BlobFive, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[216.37px]' },
	{ wrap: 'h-[121.942px]', blobCls: 'absolute top-[110px] right-0 -z-10 opacity-80', blob: BlobSix, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[216.37px]' },
	{ wrap: 'h-[121.942px]', blobCls: 'absolute top-[110px] right-0 -z-10 opacity-80', blob: BlobTen, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[216.37px]' },
	{ wrap: 'h-[145.93px] mb-4', blobCls: 'absolute top-[50px] right-[10px] -z-10 opacity-80', blob: BlobSeven, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[231px]' },
	{ wrap: 'h-[145.93px] mb-4', blobCls: 'absolute top-14 right-[10px] -z-10 opacity-80', blob: BlobTwo, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[237px]' },
	{ wrap: 'h-[145.93px] mb-4', blobCls: 'absolute top-[65px] right-0 -z-10 opacity-80', blob: BlobThree, titleWrap: 'max-w-[211.42px] text-center justify-center', pCls: 'max-w-[216.37px]' },
];
const ROWS = [
	{ cls: 'w-full space-x-[86px] flex justify-center', slots: [0, 1, 2] },
	{ cls: 'w-full space-x-[55px] flex justify-center', slots: [3, 4, 5, 6] },
	{ cls: 'w-full space-x-[86px] flex justify-center', slots: [7, 8, 9] },
];

function Card({ slot, card, index }) {
	const icon = iconFor(card, ICONS, index);
	return (
		<div className='relative space-y-[13px] text-center h-fit flex flex-col items-center'>
			<div className={slot.wrap}>
				{/* SVG blob background */}
				<div className={slot.blobCls}>{slot.blob}</div>
				<img src={icon} alt='' className={card.iconUrl ? 'h-[108px] w-auto' : undefined} />
			</div>
			<div className={slot.titleWrap}>
				<span class='text-[#75CB31] text-[26.49px] font-normal MadeGentle leading-8'>{card.title1}</span>{' '}
				<br />
				<span class={`text-[#004aad] ${slot.title2Full ? 'w-full ' : ''}text-[26.49px] font-normal font-['League_Spartan'] leading-8`}>{card.title2}</span>
			</div>
			<p className={`${slot.pCls} text-[#004AAD] min-h-[48.08px] text-center justify-start text-[15px] font-medium font-['Montserrat'] leading-[25px]`}>{card.text}</p>
		</div>
	);
}

export default function CampFeatures() {
	const cards = mergeCards(useCms(BENEFITS_QUERY)).filter((c) => !c.hidden);
	return (
		<section className=' w-full space-y-[70px]'>
			{ROWS.map((row, r) => {
				const items = row.slots.map((s) => ({ slot: SLOTS[s], card: cards[s], index: s })).filter((x) => x.card);
				if (!items.length) return null;
				return (
					<div key={r} className={row.cls}>
						{items.map(({ slot, card, index }) => <Card key={card._key || index} slot={slot} card={card} index={index} />)}
					</div>
				);
			})}
		</section>
	);
}
