import { MdOutlineWorkOutline } from "react-icons/md";
import Section from "../layout/Section";
import Container from "../layout/Container";
import { useLanguageContext } from "@/hooks/LanguageProvider";

function Experience() {
    const language = useLanguageContext()
    const experience = language.experience
    return (
        <>
            <Section id="experience">
                <Container>
                    <div data-aos="fade-up">
                        <header className="flex items-center gap-4 mb-8">
                            <MdOutlineWorkOutline className="size-8 dark:text-darkText-primary" />
                            <h2 className="text-2xl font-medium dark:text-darkText-primary">{experience.title}</h2>
                        </header>
                        <div className="flex items-center gap-4">
                            <span className="relative flex size-3">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-75"></span>
                                <span className="relative inline-flex size-3 rounded-full bg-amber-400"></span>
                            </span>
                            <div className="flex flex-col gap-2">
                                <h3 className="text-xl text-amber-300 font-medium">{experience.internship}</h3>
                                <p className="font-medium dark:text-darkText-primary">{experience.date}</p>
                                <p className="dark:text-darkText-primary">{experience.text}</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    )
}

export default Experience
