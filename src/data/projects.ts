export type Project = {
	slug: string;
	title: string;
	role: string;
	year: string;
	tags: string[];
	summary: string;
	image: string;
	href?: string;
};

export const projects: Project[] = [
	{
		slug: 'project-one',
		title: 'Project One',
		role: 'Direction & Motion',
		year: '2025',
		tags: ['Broadcast', 'Motion Graphics'],
		summary: 'Replace with a short description of this project.',
		image: '/images/placeholder-1.jpg',
	},
	{
		slug: 'project-two',
		title: 'Project Two',
		role: 'Design & Animation',
		year: '2024',
		tags: ['Brand', '3D'],
		summary: 'Replace with a short description of this project.',
		image: '/images/placeholder-2.jpg',
	},
	{
		slug: 'project-three',
		title: 'Project Three',
		role: 'Creative Direction',
		year: '2024',
		tags: ['Title Sequence'],
		summary: 'Replace with a short description of this project.',
		image: '/images/placeholder-3.jpg',
	},
];
