interface Config {
    siteName: string;
    description: string;
    logoSrc: string;
    navList: { text: string; link: string }[];
}

export const Config: Config = {
    siteName: 'NVP-BOKE',
    description: '这是wode ',
    logoSrc: '/n.png',
    navList: [
        { text: 'Home', link: '/' },
        { text: 'Examples', link: '/markdown-examples' }
    ]
}