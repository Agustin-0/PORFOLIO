import { AiOutlineMail } from "react-icons/ai"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import ImgEnglishCards from '../assets/cabecera.webp'

export const data = {
    "es": {
        "language": "es",
        "navbar": {
            "presentation": "Presentación",
            "experience": "Experiencia",
            "projects": "Proyectos",
            "technologies": "Tecnologías",
            "toggleLanguage": {
                "ariaLabel": "cambiar el idioma a inglés",
                "title": "Cambiar el idioma"
            },
            "toggleTheme": {
                "ariaLabelDark": "Cambiar el tema a dark",
                "ariaLabelLight": "Cambiar el tema a light",
                "title": "Cambiar el tema de la pagina"
            }

        },
        "presentation": {
            "title": "Desarrollador",
            "text": "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore quae facere repellat hic voluptatum asperiores minus reiciendis dolores recusandae, cumque optio? Explicabo",
            "buttons":[
                {
                    "id": 1,
                    "textContext": "GitHub",
                    "refHref": "https://github.com/Agustin-0",
                    "icon" : FaGithub,
                },
                {
                    "id": 2,
                    "textContext": "LinkedIn",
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
        },
        "experience": {
            "title": "Experiencia laboral",
            "internship": "Pasantía frontend",
            "date": "Enero 2026 - Actualmente",
            "text": "Lorem, ipsum dolor sit amet consectetur adipisicing elit.Vero quis vel aliquid, delectus deserunt rerum. Dolores cupiditate dolorum quia at, possimus quisquam animi excepturi optio. Nostrum temporibus pariatur id eveniet!"
        },
        "projects": {
            "title": "Mis proyectos",
            "projectsList":[
                {
                "id": 1,
                "img": ImgEnglishCards,
                "imgAlt": "Una imagen del proyecto English cards",
                "title" : "English cards",
                "text": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate maxime velit enim laudantium, laborum quidem porro dolorem expedita amet repellendus sit aperiam dicta dolore iure, eius maiores veritatis est magnam.",
                "url": "https://inglish-cards.vercel.app/",
                "shadow": "shadow-[#FEDA64]",
                "link": "Continuar leyendo"
                },
                {
                "id": 2,
                "img": ImgEnglishCards,
                "imgAlt": "Una imagen del proyecto English cards",
                "title" : "English cards",
                "text": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate maxime velit enim laudantium, laborum quidem porro dolorem expedita amet repellendus sit aperiam dicta dolore iure, eius maiores veritatis est magnam.",
                "url": "https://inglish-cards.vercel.app/",
                "shadow": "shadow-[#FEDA64]",
                "link": "Continuar leyendo"
                }

            ]
        },
        "technologies": {
            "technologies": "Tecnologías",
            "frontend": "frontend",
            "tools": "Herramientas",
            "learning": "Aprendiendo"
        },
        "footer": {
            "button": "Contacto"
        }
    },
    "en": {
        "language": "en",
        "navbar": {
            "presentation": "Presentation",
            "experience": "Experience",
            "projects": "Projects",
            "technologies": "Technologies",
            "toggleLanguage": {
                "ariaLabel": "Change the language to English",
                "title": "Change language"
            },
            "toggleTheme": {
                "ariaLabelDark": "Change the theme to dark",
                "ariaLabelLight": "Switch to light theme",
                "title": "Change the page theme"
            }
        },
        "presentation": {
            "title": "Developer",
            "text": "Lorem Ingles ipsum, dolor sit amet consectetur adipisicing elit. Dolore quae facere repellat hic voluptatum asperiores minus reiciendis dolores recusandae, cumque optio? Explicabo",
            "buttons":[
                {
                    "id": 1,
                    "textContext": "GitHub",
                    "refHref": "https://github.com/Agustin-0",
                    "icon" : FaGithub
                },
                {
                    "id": 2,
                    "textContext": "LinkedIn",
                    "refHref": "https://www.linkedin.com/in/agustin-undefined-532809421/",
                    "icon" : FaLinkedin
                },
                {
                    "id": 3,
                    "textContext": "Contact",
                    "refHref": "mailto:gutierrezagustindev@gmail.com?subject=contact via your website web&body=Hi Pepe, I’m reaching out to you from...",
                    "icon" : AiOutlineMail
                }
            ]
        },
        "experience": {
            "title": "Work experience",
            "internship": "Internship",
            "date": "January 2026 - Actually",
            "text": "Lorem, ingles ipsum dolor sit amet consectetur adipisicing elit.Vero quis vel aliquid, delectus deserunt rerum. Dolores cupiditate dolorum quia at, possimus quisquam animi excepturi optio. Nostrum temporibus pariatur id eveniet!"
        },
        "projects": {
            "title": "My projects",
            "projectsList":[
                {
                "id": 1,
                "img": ImgEnglishCards,
                "imgAlt": "An image of the English cards project",
                "title" : "English cards",
                "text": "Lorem ingles ipsum dolor sit amet consectetur adipisicing elit. Voluptate maxime velit enim laudantium, laborum quidem porro dolorem expedita amet repellendus sit aperiam dicta dolore iure, eius maiores veritatis est magnam.",
                "url": "https://inglish-cards.vercel.app/",
                "shadow": "shadow-[#FEDA64]",
                "link": "Continue reading"
                },
                {
                "id": 2,
                "img": ImgEnglishCards,
                "imgAlt": "An image of the English cards project",
                "title" : "English cards",
                "text": "Lorem ingles ipsum dolor sit amet consectetur adipisicing elit. Voluptate maxime velit enim laudantium, laborum quidem porro dolorem expedita amet repellendus sit aperiam dicta dolore iure, eius maiores veritatis est magnam.",
                "url": "https://inglish-cards.vercel.app/",
                "shadow": "shadow-[#FEDA64]",
                "link": "Continue reading"
                }

            ]
        },
        "technologies": {
            "technologies": "Technologies",
            "frontend": "frontend",
            "tools": "Tools",
            "learning": "Learning"
        },
        "footer": {
            "button": "Contact"
        }
    },
}