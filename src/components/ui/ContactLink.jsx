
export default function ContactLink({textContext, icon: Icon, RefHref}) {
    return (
        <>
            <a target="_blank" rel="noopener noreferrer" href={RefHref}
                className="group flex items-center gap-1 border p-2 rounded-4xl text-lightText-primary border-lightText-primary hover:bg-darkmode-secundary
                     dark:text-darkText-primary dark:border-darkText-primary dark:hover:bg-lightmode-primary 
                        transition duration-300 sm:cursor-pointer">
                <Icon className="text-lightText-primary group-hover:text-lightmode-primary size-8
                     dark:text-darkText-primary dark:group-hover:text-lightText-primary" />
                <span className="text-lightText-primary group-hover:text-lightmode-primary dark:text-darkText-primary dark:group-hover:text-lightText-primary">
                    {textContext}
                </span>
            </a>
        </>
    )
}