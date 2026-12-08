import React, {useEffect, useState} from "react";
import { useRouter } from "next/router";
 import { Card, CardProps } from "../../components/card/card";
import { Heading } from "../../components/typography/heading";
import { SectionWrapper } from "../../components/sectionWrapper";
import { v4 as uuidv4} from 'uuid';
import { SelectFilter } from "../../components/select/SelectFilter";
import formatTag from "../../utils/formatTag";
import { format } from "date-fns";

interface filterProps {
    /**
     * Skills (i.e. React, TypeScript)
     */
    skills?: string[],
    /**
     * industries
     */
    industries?: string[],
}

interface projectsProps {
    /**
     * Title
     */
    title?: string,
    /** 
     * Projects
     */
    projects?: CardProps[],
    /**
     * Section Id
     */
    id?: string,
    /**
     * Project clicked
     */
    onClick?: (e) => void,
    /**
     * Filter props
     */
    filters?: filterProps,
    setActiveProject?: any,
    setModalOpen?: any,
}

export const Projects = ({
    title,
    projects,
    setActiveProject,
    filters,
    setModalOpen,
    id
}:projectsProps) => {

    const router = useRouter();

    const [selectedSkillsFilter, setSelectedSkillsFilter] = useState("");

    const [selectedIndustryFilter, setSelectedIndustryFilter] = useState("");

    const [filteredProjects, setFilteredProjects] = useState(projects as CardProps[]);

    useEffect(() => {

        if(Boolean(projects)) {
            
            let projectsDataLowercaseSkills = [] as any;

            let filteredBySkills = [] as any;

            let filteredByIndustry = [] as any;

            if(Boolean(projects)) {
                 projects?.map((project) => {            
                    console.log(project?.tags);
                    const newProjectTags = project?.tags?.map((tag) => {return tag?.toLowerCase()?.replace(" ", "-")?.replace(".", "")});
                    const newProject = {...project, tags: newProjectTags}
                    projectsDataLowercaseSkills.push(newProject);
                 })
            }

            if(Boolean(projectsDataLowercaseSkills?.length > 0)) {
                projectsDataLowercaseSkills?.map((project) => {                
                    if(project?.tags?.includes(selectedSkillsFilter)) {
                        filteredBySkills.push(project)
                    }
                })
            }

            /* Skill selected AND industry selected */
            if((selectedSkillsFilter !== "technical-skills") && (selectedIndustryFilter !== "industry-sector")) {  
                filteredByIndustry = filteredBySkills?.filter((project) => {return project?.industry?.toLowerCase() === selectedIndustryFilter});
                const titles = filteredByIndustry?.map((project => project?.title));
                setFilteredProjects(
                    projects?.filter((project) => titles?.includes(project?.title)) ?? []
                )
            /* Skill NOT selected AND industry selected */
            } else if((selectedSkillsFilter === "technical-skills") && (selectedIndustryFilter !== "industry-sector")) {
                filteredByIndustry = projects?.filter((project) => {return project?.industry?.toLowerCase() === selectedIndustryFilter})
                setFilteredProjects(filteredByIndustry);
            /* Skill selected AND industry NOT selected */
            } else if((selectedSkillsFilter !== "technical-skills") && (selectedIndustryFilter === "industry-sector")) {
                const titles = filteredBySkills?.map((project => project?.title));
                setFilteredProjects(
                    projects?.filter((project) => titles?.includes(project?.title)) ?? []
                )
            /* Skill NOT selected AND industry NOT selected */
            } else if (selectedSkillsFilter === "technical-skills" && selectedIndustryFilter === "industry-sector") {
                projects && setFilteredProjects(projects);
            }
        }
    }, [selectedSkillsFilter, selectedIndustryFilter]);

    useEffect(() => {
        setSelectedSkillsFilter(
            filters?.skills ? formatTag(filters?.skills[0]) : ''
        );
        setSelectedIndustryFilter(
            filters?.industries ? formatTag(filters?.industries[0]) : ''
        );
        projects && setFilteredProjects(projects);
    }, [])

    return (
        <SectionWrapper id={id} theme={"portfolio"}>
                <div className="flex flex-col gap-md">
                    {title &&
                        <Heading hTag={"3"} fontStyle={"san-serif"} weight={"bold"}>{title}</Heading>
                    }
                    <div className="grid grid-cols-12 gap-sm">
                        {filters?.skills &&                
                            <div className="col-span-12 md:col-span-6 lg:col-span-3">    
                                    <SelectFilter 
                                        filterOptions={filters?.skills}
                                        filterId={"skills-filter"}
                                        selectedFilter={selectedSkillsFilter}
                                        setSelectedFilter={setSelectedSkillsFilter}                            
                                    />                                
                            </div>
                        }
                        {filters?.industries && 
                            <div className="col-span-12 md:col-span-6 lg:col-span-3 hidden">
                                <SelectFilter 
                                    filterOptions={filters?.industries}
                                    filterId={"industry-filter"}
                                    selectedFilter={selectedIndustryFilter}
                                    setSelectedFilter={setSelectedIndustryFilter}
                                />                      
                            </div>
                        }     
                    </div>
                    {filteredProjects ?
                        <div className="flex flex-col md:grid md:grid-cols-12 gap-8">
                            {filteredProjects?.map((project, index) => { 
                                let id = uuidv4();                                                                      
                                let newIndex = index; 
                                return(                                
                                    project.status === "published" &&
                                       
                                    <div key={id} className="w-full md:col-span-6 lg:col-span-4">
                                                <Card 
                                                    key={id}
                                                    index={newIndex}
                                                    id={project?.id}
                                                    title={project?.title}                                                
                                                    thumbnail={project?.thumbnail}
                                                    featuredImage={project?.featuredImage}
                                                    tags={project?.tags}
                                                    featured={project?.featured}
                                                    excerpt={project?.excerpt}
                                                    content={project?.content}
                                                    agency={project?.agency}
                                                    gallery={project?.gallery}
                                                    buttonLink={project?.buttonLink}   
                                                    setActiveProject={setActiveProject}
                                                    setModalOpen={setModalOpen}
                                                />                                        
                                    </div>        
                                )}
                            )}
                        </div>
                    : 
                        <p>Sorry! No results found!</p>
                    }
                </div>
        </SectionWrapper>
    )
}