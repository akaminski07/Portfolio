export interface SocialLink{
    id: string;
    name: string;
    url: string;
    icon: string;
}

export const socialLinks: SocialLink[] = [
    {
        id: 'github',
        name: 'github',
        url: 'https://github.com/akaminski07',
        icon: 'fa-brands fa-github',
    },
    {
        id: 'linkedin',
        name: 'linkedin',
        url: 'https://www.linkedin.com/in/adriankaminski07/',
        icon: 'fa-brands fa-linkedin',
    },
    {
        id: 'mail',
        name: 'mail',
        url: 'mailto:aakaminski07@gmail.com',
        icon: 'fa-solid fa-envelope',
    },
];