import Card from '../ui/Card'
import Section from '../layout/Section'
import Container from '../layout/Container'
import { useLanguageContext } from '@/hooks/LanguageProvider'

function Projects() {
  const {projects} = useLanguageContext()
  console.log(projects)

  return (
    <Section id="projects">
      <Container>
        <div  data-aos="fade-up" className='flex flex-col'>
          <h2 className='pb-6 text-center text-lightText-primary dark:text-darkText-primary'>
            {projects.title}
          </h2>
          <div className="flex flex-col items-center justify-center gap-8 sm:flex-row">
            { projects.projectsList.map( (project) => (
              <Card key={project.id} img={project.img} imgAlt={project.imgAlt} title={project.title}
               text={project.text} url={project.url} shadow ={project.shadow} link={project.link} /> ))
            }
          </div>
        </div>
      </Container>
    </Section>
  )
}

export default Projects