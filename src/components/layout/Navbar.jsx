import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { IoMenu, IoSunnyOutline, IoMoonOutline } from "react-icons/io5";
import { Switch } from "@/components/ui/switch"
import { useLanguageContext, useToggleContext } from "@/hooks/LanguageProvider";
import { GrLanguage } from "react-icons/gr";

// aca deberiamos separar responsibilidades para mejorar el codigo o hacerlo mas legible 

function NavbarMobile() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const handleToggle = useToggleContext()
  const language = useLanguageContext()
  const navbar = language.navbar
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  return (
    <div className=" dark:bg-darkmode-primary static">
      <div className="md:hidden">
        <div className="bg-lightmode-secundary dark:bg-darkmode-primary dark:text-darkText-primary" onClick={toggleMenu}>
          <IoMenu className="size-8" />
        </div>
        <div onClick={toggleMenu} className={`absolute z-10 top-0 left-0 h-screen w-1/2 bg-black opacity-70 
            transform transition-transform duration-300 ease-in-out
            ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        ></div>
        <div
          className={`absolute z-10 top-0 right-0 h-screen w-1/2 dark:bg-darkmode-primary bg-darkText-primary 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex justify-end p-4" onClick={toggleMenu}>X</div>
          <div className="flex flex-col items-center gap-2">
            <a href="#presentation" className="dark:text-lightmode-primary font-medium">{navbar.presentation}</a>
            <a href="#experience" className="dark:text-lightmode-primary font-medium">{navbar.experience}</a>
            <a href="#projects" className="dark:text-lightmode-primary font-medium">{navbar.projects}</a>
            <a href="#technologies" className="dark:text-lightmode-primary font-medium">{navbar.technologies}</a>
            <Switch onClick={toggleTheme} />
            <button onClick={handleToggle} className="flex items-center gap-1 shadow-md  border rounded-2xl p-2 cursor-pointer"
            aria-label={navbar.toggleLanguage.ariaLabel}
            title={navbar.toggleLanguage.title}
            >
              <GrLanguage />
              <p>{language.language === "es"? "ES": "EN"}</p>
            </button>  
          </div>
        </div>
      </div>

      <div className="hidden md:block py-4 px-4">
        <nav className="flex justify-center items-center gap-4">
          <a href="#presentation" className="dark:text-lightmode-primary font-medium">{navbar.presentation}</a>
          <a href="#experience" className="dark:text-lightmode-primary font-medium">{navbar.experience}</a>
          <a href="#projects" className="dark:text-lightmode-primary font-medium">{navbar.projects}</a>
          <a href="#technologies" className="dark:text-lightmode-primary font-medium">{navbar.technologies}</a>
          <button onClick={toggleTheme}
          aria-label={theme === "dark"? navbar.toggleTheme.ariaLabelLight : navbar.toggleTheme.ariaLabelDark}
          title={navbar.toggleTheme.title}
          >
            {theme === "dark" ? <IoSunnyOutline /> : <IoMoonOutline />}
          </button>
          <button onClick={handleToggle} className="flex items-center gap-1 shadow-md  border rounded-2xl p-2 cursor-pointer"
            aria-label={navbar.toggleLanguage.ariaLabel}
            title={navbar.toggleLanguage.title}
          >
            <GrLanguage />
            <p>{language.language === "es"? "ES": "EN"}</p>
          </button>  
        </nav>
      </div>

    </div>
  );
}

export default NavbarMobile;
