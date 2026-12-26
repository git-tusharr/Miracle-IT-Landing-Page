import TraineeFeedbackSlider from '@/components/common/TraineeFeedbackSlider';

export default function CybersecurityExperience() {
  return (
    <section className="proof-course-section" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="section-tag-pill">Verified Student Proof</span>
          <h2>Student Experience</h2>
          <p>Real results and verified reviews from students trained across our Central India workstation labs.</p>
        </div>

        <div className="placements-strip">
          <div className="student-hire-card">
            <img src="/PlacedStudentsMiracleIt/Astik Sarathe-Infosys.png" alt="Astik Sarathe placed at Infosys" className="student-hire-avatar" />
            <span className="student-name">Astik Sarathe</span>
            <span className="student-company">Infosys</span>
          </div>

          <div className="student-hire-card">
            <img src="/PlacedStudentsMiracleIt/Akshat-Accenture.jpg" alt="Akshat placed at Accenture" className="student-hire-avatar" />
            <span className="student-name">Akshat</span>
            <span className="student-company">Accenture</span>
          </div>

          <div className="student-hire-card">
            <img src="/PlacedStudentsMiracleIt/Anuj Kumar Kaushal- TCS.jpeg" alt="Anuj Kumar Kaushal placed at TCS" className="student-hire-avatar" />
            <span className="student-name">Anuj Kaushal</span>
            <span className="student-company">TCS</span>
          </div>

          <div className="student-hire-card">
            <img src="/PlacedStudentsMiracleIt/Siddhant- Infosys.jpeg" alt="Siddhant placed at Infosys" className="student-hire-avatar" />
            <span className="student-name">Siddhant</span>
            <span className="student-company">Infosys</span>
          </div>

          <div className="student-hire-card">
            <img src="/PlacedStudentsMiracleIt/Namit Shirode- Uline (USA).jpeg" alt="Namit Shirode placed at Uline USA" className="student-hire-avatar" />
            <span className="student-name">Namit Shirode</span>
            <span className="student-company">Uline (USA)</span>
          </div>

          <div className="student-hire-card">
            <img src="/PlacedStudentsMiracleIt/Mohit- Dot9 Games.jpeg" alt="Mohit placed at Dot9 Games" className="student-hire-avatar" />
            <span className="student-name">Mohit</span>
            <span className="student-company">Dot9 Games</span>
          </div>
        </div>

        <TraineeFeedbackSlider />
      </div>
    </section>
  );
}
