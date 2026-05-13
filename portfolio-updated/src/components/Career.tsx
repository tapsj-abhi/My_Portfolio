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
                <h4>Full Stack Java Developer Trainee</h4>
                <h5>CETPA Infotech Pvt. Ltd.</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Training in Java, React, JDBC, and REST APIs. Building proficiency
              in full stack development with a focus on enterprise Java and
              modern frontend frameworks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer Trainee</h4>
                <h5>Techind</h5>
              </div>
              <h3>Nov 2025</h3>
            </div>
            <p>
              Training in React, Flutter, Selenium, and REST APIs. Developing
              cross-platform mobile and web applications alongside automated
              testing workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Master of Computer Applications</h4>
                <h5>Chandigarh University</h5>
              </div>
              <h3>2023–25</h3>
            </div>
            <p>
              MCA with a 7.1 CGPA. Served as Class Representative. Built a
              strong foundation in computer science, software engineering, and
              application development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
