import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import ImgMorty from "../../assets/morty.jpg"
import Section from "../layout/Section";
import Container from "../layout/Container";
import ContactLink from "../ui/ContactLink";

function Presentation() {
    const buttonList = [
        {
            "id": 1,
            "textContext": "GitHub",
            "refHref": "https://github.com/Agustin-0",
            "icon" : FaGithub
        },
        {
            "id": 2,
            "textContext": "Linkedin",
            "refHref": "https://www.linkedin.com/in/agustin-undefined-532809421/",
            "icon" : FaLinkedin
        },
        {
            "id": 3,
            "textContext": "Contacto",
            "refHref": "mailto:tucorreo@gmail.com?subject=Contacto desde tu pagina web&body=Hola Agustin te contacto de ...",
            "icon" : AiOutlineMail
        }
    ]
    return (
        <>
            <Section id="presentacion">
                <Container>
                    <div className="dark:bg-darkmode-secundary mt-10 md:mt-0 md:py-12 sm:pt-24 ">
                        <header className="flex flex-col-reverse gap-8 justify-center mb-16">
                            <div data-aos="fade-up">
                                <h1 className="text-9xl dark:text-darkText-primary">
                                    Desarrollador <span className="text-amber-300 font-medium">Frontend</span>
                                </h1>
                                <h2 className="dark:text-darkText-primary">Agustin Gutierrez</h2>
                            </div>
                            <img fetchPriority="high" src={ImgMorty} alt="Una imagen de ejemplo de Morty" className=" rounded-full w-24 h-24" />
                        </header>
                        <p className="dark:text-darkText-primary" data-aos="fade-up">
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore quae facere repellat hic voluptatum asperiores minus reiciendis dolores recusandae, cumque optio? Explicabo
                        </p>
                        <nav className="pt-4" data-aos="fade-up">
                            <ul className="flex justify-items-start items-center flex-wrap gap-2">
                                {buttonList.map((button) => (
                                    <li>
                                        <ContactLink  key={button.id} textContext={button.textContext} icon={button.icon} RefHref={button.refHref} />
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