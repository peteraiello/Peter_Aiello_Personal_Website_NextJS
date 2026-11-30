import React, {useContext} from "react";
import Image from "next/image";
import {Heading} from '../../components/typography/heading';
import { SectionWrapper } from "../../components/sectionWrapper";
import { ProfileLink, profileLinkProps } from "./profileLink";
import { v4 as uuidv4} from 'uuid';
import { Button, buttonProps } from "../../components/button/button";
import { TextContent } from "../../components/typography/textContent";
import { CardProps } from "../../components/card/card";
import { customImageProps } from "../../components/image/image";
import { Tags } from "../../components/tag/tags";
import { GreaterThanIcon } from "../../components/icons/greater-than-icon";
import { LessThanIcon } from "../../components/icons/less-than-icon";
import { ProfileImage } from "../../components/ProfileImage/ProfileImage";
import profilePicGradient from "../../public/images/gradients/profile-pic-gradient.png";
import profilePicGradientDrk from "../../public/images/gradients/profile-pic-gradient-dark-theme.png";
import { ThemeContext } from "../../context/ThemeContext/ThemeContext";
import { Typewriter } from "../../components/Typewriter/Typewriter";


interface OverviewProps {
    /**
     * Name
     */
    name?: string,
    /**
     * Job title
     */
    jobTitle?: string,
    /**
     * Profile desc
     */
    profileDesc?: string,
    /**
     * Profile links
     */
    links?: profileLinkProps[],
    /**
     * Resume link
     */
    resumeLink?: buttonProps,
    /**
     * Skills
     */
    skillGroups?: {
        /**
         * Group title i.e. "Soft skills", "Software skills"
         */
        title: string,
        /**
         * The tags
         */
        skills?: string[]
    }[],
    /**
     * Cards
     */
    cards?: CardProps[],
     /**
     * Section Id
     */
     id?: string,
    /**
     * Custom Image
     */
    profileImage?: customImageProps,
}

export const Overview = ({
    name, 
    jobTitle,
    profileDesc,
    links,
    resumeLink,
    skillGroups,
    cards,
    id,
    profileImage
}:OverviewProps) => { 

    const {darkThemeActive} = useContext(ThemeContext);


    return (
        <SectionWrapper id={id} theme={"overview"}>
            <div className="grid gap-sm grid-cols-12">
                <div className="col-span-12 md:col-span-8 xl:col-span-7">
                    <div className="flex flex-col gap-[40px] md:gap-[60px] lg:gap-[80px]">
                        {/* {profileImage?.src && 
                            <div className="flex items-center justify-center md:hidden">     
                                <div className="w-[60%] relative mt-5">
                                    <Image className="z-[-1] absolute w-full h-full scale-150" quality={100} width={640} height={966} src={ !darkThemeActive ? profilePicGradient.src : profilePicGradientDrk.src } alt={"Profile pic gradient"} />
                                    <ProfileImage mobileOnly={false} image={{src: profileImage?.src, alt: "peter aiello profile pic mobile"}} />                   
                                    <ProfileImage mobileOnly={true} image={{src: profileImage?.src, alt: "peter aiello profile pic mobile"}} />                   
                                </div>
                            </div>
                        } */}

                        <div className="relative">                                                                        
                            <Image className="profile-pic-blur-desktop z-[-1] absolute w-full h-full scale-150" quality={100} width={640} height={966} src={ !darkThemeActive ? profilePicGradient.src : profilePicGradientDrk.src } alt={"Profile pic gradient"} />
                            {profileImage?.src &&
                                <ProfileImage mobileOnly={false} image={{src: profileImage?.src, alt: "peter aiello profile pic desktop"}}  />                   
                            }
                        </div>
                        {name &&
                            <div className="flex items-center gap-[10px]">
                                <span className="w-[24px] md:min-w-[55px] md:w-[55px]">
                                    <GreaterThanIcon />
                                </span>
                                {name &&
                                    <span className="min-h-[60px] md:min-h-[72px] lg:min-h-[108px]">
                                        <Typewriter text={name} />
                                    </span>
                                }
                                <span className="w-[24px] md:min-w-[55px] md:w-[55px]">
                                    <LessThanIcon />
                                </span>
                            </div>
                        }                                                        
                        {jobTitle && 
                            <div className="lg:mb-lg w-full md:w-[80%] xl:w-full pl-0 lg:pl-10">
                                <Heading variant={"lighter"} hTag="2" fontSize={"lg"} fontStyle={'san-serif'} classes="font-normal">{jobTitle}</Heading>
                            </div>
                        }
                        {links &&
                            <ul className="list-none flex flex-col gap-y-5">
                                {links?.map((link) => {
                                    let id = uuidv4();
                                    return(
                                        <ProfileLink 
                                            preLabel={link?.preLabel}
                                            label={link?.label}
                                            customLink={{href: link?.customLink?.href, target: link?.customLink?.target}}
                                            key={id}
                                        />
                                    )
                                })}
                            </ul>
                        }                        
                        {profileDesc && 
                            <div className="profile-overview w-full md:w-[80%]">
                                <TextContent>
                                    {profileDesc}
                                </TextContent>
                            </div>
                        }
                        {resumeLink?.label &&
                            <div className="lg:mt-5">
                                <Button 
                                    label={resumeLink?.label}
                                    href={resumeLink?.href}
                                    icon={resumeLink?.icon}
                                />
                            </div>
                        }
                    </div>                 
                </div>
                <div className="col-span-12 md:col-start-10 md:col-span-3 xl:col-start-9 xl:col-span-4">
                    <div className="flex flex-col justify-center md:justify-end w-full">
                        <div className="relative">                                                                        
                            <Image className="profile-pic-blur-desktop z-[-1] absolute w-full h-full scale-150" quality={100} width={640} height={966} src={ !darkThemeActive ? profilePicGradient.src : profilePicGradientDrk.src } alt={"Profile pic gradient"} />
                            {profileImage?.src &&
                                <ProfileImage mobileOnly={false} image={{src: profileImage?.src, alt: "peter aiello profile pic desktop"}}  />                   
                            }
                        </div>
                        {skillGroups &&
                            <div className="flex flex-col gap-md lg:gap-[60px] mt-sm md:mt-md">
                                {skillGroups?.map((group, index) => {   
                                    return (                 
                                        <div key={index} className="flex flex-col gap-2 z-10">                               
                                            {Boolean(group?.skills) &&
                                                <Tags title={group?.title} tags={group?.skills} />
                                            }
                                        </div>      
                                    )                                                                 
                                })}
                            </div>
                        }             
                    </div>
                </div>
            </div>          
        </SectionWrapper>
    )
}