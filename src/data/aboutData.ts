export interface ListItem {
    id: string;
    listTitle: string;
    listIcon: string;
    listDesc?: string;
}

export interface AboutCard {
    id: string;
    colSpan: string;
    subTitle?: string;
    title?: string;
    smallTitle?: string;
    description?: string;
    items?: ListItem[];
    topSpacing?: boolean;
}

export const aboutCards: AboutCard[] = [
    {
        id: 'intro',
        colSpan: 'col-lg-8',
        subTitle: 'STUDENT WEBDEVELOPER',
        title: 'Adrian Kaminski',
        topSpacing: true,
    },
    {
        id: 'location',
        colSpan: 'col-lg-4',
        subTitle: 'BASED IN',
        title: 'The Netherlands',
        topSpacing: true,
    },
    {
        id: 'education',
        colSpan: 'col-lg-5',
        smallTitle: 'Education',
        description: `I'm currently studying software development at SintLucas in Eindhoven, where I focus on building modern interfaces and learning the tools behind scalable web applications.`,
        items: [
            {id: '1', listTitle: 'Blariacumcollege', listIcon: 'fa-solid fa-school', listDesc:'2019 - 2023'},
            {id: '2', listTitle: 'SintLucas Eindhoven', listIcon: 'fa-solid fa-user-graduate', listDesc:'2023 - Present'}
        ]
    },
    {
        id: 'skills',
        colSpan: 'col-lg-7',
        smallTitle: 'Skills',
        description: `I'm interested in modern web technologies and enjoy exploring how different tools can be combined to build clean, user-friendly interfaces.`,
        items: [
            {id: '1', listTitle: 'React', listIcon: 'fa-brands fa-react'},
            {id: '2', listTitle: 'Typescript', listIcon: 'fa-brands fa-typescript'},
            {id: '3', listTitle: 'Bootstrap & SCSS', listIcon: 'fa-brands fa-bootstrap'},
            {id: '4', listTitle: 'Git VCS', listIcon: 'fa-brands fa-github'},
            {id: '5', listTitle: 'Vue.js', listIcon: 'fa-brands fa-vuejs'},
            {id: '6', listTitle: 'Figma', listIcon: 'fa-brands fa-figma'},
            {id: '7', listTitle: 'Responsive Design', listIcon: 'fa-solid fa-pager'},
            {id: '8', listTitle: 'N8N', listIcon: 'fa-solid fa-diagram-project'},
        ]
    },
    /*
    {
        id: 'hobbies',
        colSpan: 'col-lg-6',
        smallTitle: 'Hobbies',
        description: 'test',
        icon: 'fa-solid fa-dumbbell'
    }, */

]