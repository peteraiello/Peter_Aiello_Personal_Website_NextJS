import ProfileImg from '../public/images/overview/profile_pic.png';
import LightThemeImg from "../public/images/overview/peter_aiello_red_bg.png"
import DarkThemeImg from "../public/images/overview/peter_aiello_blue_bg.png"

export const profileImg = {
    src: ProfileImg.src,
    alt: 'profile img',
}

export const profileLightTheme = {
    src: LightThemeImg.src,
    alt: "Light theme profile image"
}

export const profileDarkTheme = {
    src: DarkThemeImg.src,
    alt: "Dark theme profile image"
}

export const exampleProfile = {
    sectionId: "overview",
    name: 'Peter Aiello.',
    jobTitle: `Full-stack<br /> web developer`,
    profileImg: profileImg,
    lightThemeImg: profileLightTheme,
    darkThemeImg: profileDarkTheme,
    profileDesc: 
        `<p>Hi, I’m Peter, a web developer from the UK, now living in Canada. I have nine years of web development experience, including five years working for an award-winning London-based design agency.</p>
        <p>I’ve built websites and component libraries for multinational clients in engineering, automotive and finance, including the world’s largest geotechnical engineering company (Keller) and one of India’s most prominent car manufacturers (Mahindra).</p>
        <p>I use modern technologies such as Next.js, Sanity, and TypeScript, and I combine visual design skills with technical competency. My strength is my resilience in seeing complex projects through to completion.</p>
        <p>Outside work, I’m an avid runner and have completed four marathons.</p>`,
    links: 
        [
            {preLabel: 'EM', label: 'hello@peteraiello.dev', customLink: {href: 'mailto:hello@peteraiello.dev'}},
            {preLabel: 'IN', label: 'linkedin.com/in/peter-aiello', customLink: {href: 'https://linkedin.com/in/peter-aiello', target: "_blank"}},
            {preLabel: 'GIT', label: 'github.com/peteraiello', customLink: {href: 'https://github.com/peteraiello', target: "_blank"}}
        ],
    resumeLink: {
        label: '',
        href: '',
        icon: ''
    },
    skillGroups: [
        {
            title: 'Hard Skills',
            skills: ["JavaScript", "TypeScript", "React", "Next.JS", "Gatsby", "GraphQL", "Sanity", "Storybook", "Tailwind CSS", "Jest", "Figma"],
        },
        {
            title: 'Soft Skills',
            skills: ["Collaboration", "Problem Solving", "Adaptability", "Attention to Detail"],
        },
    ],
}