import ImgMorty from "../../assets/morty.webp"
import Section from "../layout/Section";
import Container from "../layout/Container";
import ContactLink from "../ui/ContactLink";
import { useLanguageContext } from "@/hooks/LanguageProvider";

function Presentation() {
    const language = useLanguageContext()
    const presentation = language.presentation

    return (
        <>
            <Section id="presentation">
                <Container>
                    <div className="dark:bg-darkmode-secundary mt-10 md:mt-0 md:py-12 sm:pt-24 ">
                        <header className="flex flex-col-reverse gap-8 justify-center mb-16">
                            <div data-aos="fade-up">
                                <h1 className="text-9xl dark:text-darkText-primary">
                                    {presentation.title} <span className="text-amber-300 font-medium">Frontend</span>
                                </h1>
                                <h2 className="dark:text-darkText-primary">Agustin Gutierrez</h2>
                            </div>
                            <img fetchPriority="high" src={ImgMorty} alt="Una imagen de ejemplo de Morty" className=" rounded-full w-24 h-24" />
                        </header>
                        <p className="dark:text-darkText-primary" data-aos="fade-up">
                            {presentation.text}
                        </p>
                        <nav className="pt-4" data-aos="fade-up">
                            <ul className="flex justify-items-start items-center flex-wrap gap-2">
                                {presentation.buttons.map((button) => (
                                    <li key={button.id} >
                                        <ContactLink textContext={button.textContext} icon={button.icon} RefHref={button.refHref} />
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </Container>
            </Section>
        </>
    )
};

export default Presentation;