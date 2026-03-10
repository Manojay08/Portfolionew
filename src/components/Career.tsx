import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intern – Java Full-stack</h4>
                <h5>Festiva moments</h5>
              </div>
              <h3>Ongoing</h3>
            </div>
            <p>
              Engaged in a structured program focused on Java Full-stack development. Building expertise in Spring Boot framework, RESTful API sessions and backend integration through mentor-led sessions and project-based applications.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. in Electronics and Communication</h4>
                <h5>RV Institute of Technology and Management</h5>
              </div>
              <h3>CGPA: 7.77</h3>
            </div>
            <p>
              Completed Bachelor of Engineering in Electronics and Communication from RV Institute of Technology and Management, Bengaluru.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
