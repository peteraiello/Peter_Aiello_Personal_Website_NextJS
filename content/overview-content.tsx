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
        `<p>Hi, I’m Peter, a web developer from the UK, now living in Canada. I have nine years of web development experience, with nearly five specializing in frontend.</p>
        <p>I’ve built websites and component libraries for clients in engineering, automotive (including electric vehicles), finance and charities, using modern headless stacks like Next.js, TypeScript and Sanity.</p>
        <p>My strength lies in my resilience to see complex projects through to completion. Outside work, I’m an avid runner and have completed four marathons. </p>`,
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