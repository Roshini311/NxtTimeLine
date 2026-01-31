// Write your code here
import {AiFillCalendar} from 'react-icons/ai'

import './index.css'

const ProjectTimelineCard = props => {
  const {projectDetails} = props
  const {projectTitle, description, imageUrl, duration, projectUrl} =
    projectDetails

  return (
    <div className="project-card">
      <img src={imageUrl} alt="project" className="project-image" />

      <div className="project-header">
        <h1 className="project-title">{projectTitle}</h1>
        <div className="duration-container">
          <AiFillCalendar className="icon" />
          <p className="duration-text">{duration}</p>
        </div>
      </div>

      <p className="project-description">{description}</p>

      <a
        href={projectUrl}
        target="_blank"
        rel="noreferrer"
        className="visit-link"
      >
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
