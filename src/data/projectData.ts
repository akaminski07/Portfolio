import eggTimer from '../assets/img/egg-timer.png';
import portfolioV1 from '../assets/img/portfoliov1.png'
import firstHTML from '../assets/img/first-html.png'
import portfolioV2 from '../assets/img/portfoliov2.png'
export interface ProjectData {
    id: string;
    title: string;
    description: string;
    image: string;
    link?: string;
    tags?: string[];
    repoLink?: string;
}

export const projects: ProjectData[] = [
    {
        id: 'portfolio',
        title: 'Current Portfolio',
        description: 'My current portfolio website, made for my school exam. I learned React, TypeScript, and Sass while building this to create a clean, modern design.',
        tags: ['REACT', 'TYPESCRIPT', 'SCSS', 'BOOTSTRAP'],
        image: portfolioV2,
    },
    {
        id: 'egg-timer',
        title: 'Egg Timer',
        description: 'A funny utility app built for fun after finding inspiration on Instagram reels, focusing on smooth frontend interactions and timing states.',
        tags: ['VUE.JS', 'BOOTSTRAP',],
        image: eggTimer,
        link: 'https://akaminski07.github.io/Egg-Timer/',
        repoLink: 'https://github.com/akaminski07/Egg-Timer',
    },
    {
        id: 'portfolioV1',
        title: 'First Portfolio',
        description: 'A school project developed in 2024 to showcase early technical milestones, personal growth, and finding my first software development internship.',
        tags: ['HTML', 'JAVASCRIPT', 'BOOTSTRAP'],
        image: portfolioV1,
    },
    {
        id: 'my-first-html',
        title: 'My First HTML',
        description: 'My first web development project completed at SintLucas. Learned about HTML & CSS basics.',
        tags: ['HTML', 'CSS'],
        image: firstHTML,
    },
]