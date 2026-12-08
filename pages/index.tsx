import {Header} from '../modules/header';
import Head from 'next/head';
import { useRouter } from 'next/router';
import React, {useEffect, useState, useContext, useCallback} from "react";
import navItems from '../data/navItems.json';
import { Overview } from '../modules/overview/overview';
import { buttonIconType } from '../components/button';
import { exampleProfile } from '../content/overview-content';
import { Projects } from '../modules/projects/projects';
import { exampleProjectData } from '../modules/projects/project-data';
import { getLatestExternalBlogPosts, getLatestPersonalBlogPosts } from './api/blog';
import { getAllProjects } from './api/projects';
import { ArticleProps } from '../modules/writing/article';
import { AppWrapper } from '../components/AppWrapper/app-wrapper';
import { ThemeProvider} from '../context/ThemeProvider';
import { ProjectModal } from '../modals/projectModal/projectModal';
import { CardProps } from '../components/card/card';
import { idProps } from '../types';
import { Articles } from '../modules/writing/articles';
import { Experience } from '../modules/experience/experience';
import { ExperienceData } from '../content/experience-content';
import { Footer } from '../modules/footer/footer';
import { FooterData } from '../modules/footer/footer-data';
import { Form } from "../modules/form/form";
import { MetaContent } from '../content/meta-content';
import { usePathname, useSearchParams } from 'next/navigation';

interface IndexProps {
    latestPersonalBlog: ArticleProps[]
    latestExternalPosts: ArticleProps[]
    allProjects: CardProps[]
    projectIds: idProps[]
}

export default function Home({
    latestPersonalBlog,
    projectIds,
    allProjects
}:IndexProps) {

    const searchParams = useSearchParams()

    const router = useRouter();

    const pathname = usePathname();

    const [activeCard, setActiveCard] = useState({
        status: "published",
        title: "",
        agency: "",
        featuredImage: {
            src: "",
            alt: ""
        },
        tags: [],
        gallery: [],
        content: "",
    } as CardProps);

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams?.toString())
            params.set(name, value)

            return params.toString()
        },
        [searchParams]
    )


    useEffect(() => {

        router.push(pathname + '?' + createQueryString('title', 'Super Dev'));

        if(router.asPath.includes("#")) {
            
            const identifier = router.asPath.split("#")[1];

            if(Boolean(allProjects && allProjects?.length > 0)) {
                
                const selectedProject = allProjects?.find((project) => {return (project?.id === identifier)});

                setActiveCard({
                    title: selectedProject?.title,
                    tags: selectedProject?.tags,
                    agency: selectedProject?.agency,
                    featuredImage: selectedProject?.featuredImage,
                    thumbnail: selectedProject?.thumbnail,
                    content: selectedProject?.content,
                    gallery: selectedProject?.gallery,
                    buttonLink: selectedProject?.buttonLink                    
                })
            }
        } 
    }, []);

    return (
        <>  
            <Head>
                <title>{MetaContent?.title ? MetaContent?.title : "Peter Aiello | Full-stack developer"}</title>
                <meta 
                    property="og:image"                
                    content={
                        process.env.NEXT_PUBLIC_ENVIRONMENT === "local" ? process.env.NEXT_PUBLIC_LOCAL_URL + "/api/og"
                        : process.env.NEXT_PUBLIC_ENVIRONMENT === "staging" ? process.env.NEXT_PUBLIC_STAGING_URL + "/api/og"
                        : process.env.NEXT_PUBLIC_PRODUCTION + "/api/og"
                    }
                />
            </Head>      
            <ThemeProvider>        
                <AppWrapper>                                
                    <Header items={navItems?.items} />
                    <Overview
                        id={exampleProfile.sectionId}
                        name={exampleProfile.name}
                        jobTitle={exampleProfile.jobTitle}
                        profileDesc={exampleProfile.profileDesc}
                        links={exampleProfile.links}
                        lightThemeImage={exampleProfile?.lightThemeImg}
                        darkThemeImage={exampleProfile?.darkThemeImg}                        
                        resumeLink={
                            {
                                label: exampleProfile.resumeLink.label,
                                href: exampleProfile?.resumeLink.href,
                                icon: exampleProfile.resumeLink.icon as buttonIconType
                            }
                        }
                        skillGroups={exampleProfile.skillGroups}
                    />

                    <Projects                         
                        id={exampleProjectData?.id}
                        title={exampleProjectData?.title}    
                        projects={allProjects as any}
                        setActiveProject={setActiveCard}
                        filters={
                            {
                                skills: exampleProjectData?.filters?.skills,
                                industries: exampleProjectData?.filters?.industries
                            }
                        }
                    />  
                                           
                    <ProjectModal             
                        title={activeCard?.title}
                        agency={activeCard?.agency}
                        tags={activeCard?.tags}     
                        projectIDs={projectIds}             
                        thumbnailImage={activeCard?.thumbnail}
                        featuredImage={activeCard?.featuredImage}
                        content={activeCard?.content}
                        buttonLink={activeCard?.buttonLink}
                        gallery={activeCard?.gallery}
                    />

                    <Experience 
                        id={ExperienceData.id}
                        title={ExperienceData.title}
                        experiences={ExperienceData.experience}
                    />
                    
                    
                    <Articles
                        id={'blog'}
                        title={'Blog'}
                        subtitle={"I enjoy writing about web development to improve my skills and knowledge. I use AI to help generate ideas, research topics, and help me write, hopefully without losing my own voice."} 
                        articles={latestPersonalBlog}     
                        noPublishedPostsMsg={'Coming soon'}                       
                    />    

                    <Form />

                    <Footer 
                        footerText={FooterData}
                    />                           
            
                </AppWrapper>
            </ThemeProvider>         
        </>
    )
}

export const getStaticProps = async () => {
  
    const latestPersonalBlog = getLatestPersonalBlogPosts()

    const latestExternalPosts = getLatestExternalBlogPosts()

    const allProjects = getAllProjects([
        'id',
        'status',
        'thumbnail',
        'featuredImage',
        'gallery',
        'title',
        'agency',
        'industry',
        'featured',
        'tags',
        'excerpt',
        'content',
        'buttonLink',
    ])

    const projectIds = getAllProjects(['id']);
  
    return {
        props: { 
            allProjects,
            latestPersonalBlog,            
            latestExternalPosts,
            projectIds
        },
    }
  }
  
