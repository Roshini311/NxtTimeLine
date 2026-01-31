// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'

import './index.css'

const CourseTimelineCard = props => {
  const {courseDetails} = props
  const {courseTitle, description, duration, tagsList} = courseDetails

  return (
    <div className="course-card">
      <div className="course-header">
        <h1 className="course-title">{courseTitle}</h1>
        <div className="duration-container">
          <AiFillClockCircle className="icon" />
          <p className="duration-text">{duration}</p>
        </div>
      </div>

      <p className="course-description">{description}</p>

      <ul className="tags-list">
         {tagsList.map(eachTag => (
       <p key={eachTag.id} className="tag-item">
          {eachTag.name}
      </p>
  ))}
</ul>

    </div>
  )
}

export default CourseTimelineCard
