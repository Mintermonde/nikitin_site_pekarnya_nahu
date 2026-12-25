import './sectionHeading.scss'

export default function SectionHeading({ id, children }) {
  return (
    <div className='section-heading'>
      <h2 className='section-heading__title' id={id}>
        {children}
      </h2>
    </div>
  )
}
