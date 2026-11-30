import eggTimer from '../assets/img/egg-timer.png'
import portfolioV1 from '../assets/img/portfoliov1.png'
//import firstHTML from '../assets/img/first-html.png'
import portfolioV2 from '../assets/img/portfoliov2.png'
import corenio from '../assets/img/corenio.png'
export interface ProjectData {
    id: string;
    title: string;
    subtitle?: string;
    description: string;
    image: string;
    link?: string;
    tags?: string[];
    repoLink?: string;
}

export const projects: ProjectData[] = [
    {
        id: 'corenio',
        title: 'Website Redesign',
        subtitle: 'Web Development Internship • 2025',
        description: `Redesigned the company's website during my internship, creating the visual design in Figma and implementing it using Corenio CMS, Bootstrap, Smarty, and JavaScript. I also contributed to multilingual website development by adding translations across other company websites.`,
        tags: ['BOOTSTRAP', 'SMARTY', 'Corenio CMS', 'JavaScript'],
        image: corenio,
    },
    {
        id: 'portfolio',
        title: 'Current Portfolio',
        subtitle: 'Personal Web Portfolio • 2026',
        description: 'My personal portfolio website, created as part of my school exam. While building it, I learned a lot about React and TypeScript, especially creating components, working with TypeScript interfaces, and organizing data. I also used Sass to create a clean, modern, and responsive design.',
        tags: ['REACT', 'TYPESCRIPT', 'SCSS', 'BOOTSTRAP'],
        image: portfolioV2,
    },
    {
        id: 'egg-timer',
        title: 'Egg Timer',
        subtitle: 'Fun Project • 2024',
        description: 'A fun little utility app inspired by Instagram Reels. Built as a personal project to experiment with frontend development, smooth interactions, and different timer states.',
        tags: ['VUE.JS', 'BOOTSTRAP',],
        image: eggTimer,
        link: 'https://akaminski07.github.io/Egg-Timer/',
        repoLink: 'https://github.com/akaminski07/Egg-Timer',
    },
    {
        id: 'portfolioV1',
        title: 'First Portfolio',
        subtitle: 'Old Portfolio • 2024',
        description: 'My first personal portfolio, created as a school project in 2024. It marked an important step in my development journey, allowing me to showcase my early projects, improve my skills, and take the first steps towards landing my first software development internship.',
        tags: ['HTML', 'JAVASCRIPT', 'BOOTSTRAP'],
        image: portfolioV1,
        link: 'https://akaminski07.github.io/old-portfolio/',
        repoLink: 'https://github.com/akaminski07/old-portfolio',
    },/*
    {
        id: 'my-first-html',
        title: 'My First HTML',
        description: 'My first web development project completed at SintLucas. Learned about HTML & CSS basics.',
        tags: ['HTML', 'CSS'],
        image: firstHTML,
    }, */
]