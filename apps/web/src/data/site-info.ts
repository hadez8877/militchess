type SiteInfo = {
	name: string;
	title: string;
	description: string;
	image: {
		src: string;
		alt: string;
	};
};

const siteInfo: SiteInfo = {
	name: 'MilitChess',
	title: 'Play chess your way',
	description:
		'MilitChess blends chess, Peruvian history, strategic card modifiers, and intelligent opponents.',
	image: {
		src: '/og/social.jpg',
		alt: 'Play chess your way'
	}
};

export default siteInfo;
