import Link from 'next/link';

const reviews = [
  {
    name: 'Ankita',
    role: 'Full Stack Development Trainee',
    text: 'I had a great time during the full stack course. I look forward to recommending this course to my friends.',
    img: '/TestimonialImages/Ankita-I had a great time during the full stack course. I look forward to recommending this course to my friends..jpg'
  },
  {
    name: 'Mohit',
    role: 'IT Career Trainee',
    text: "It's one of the best institutes in MP for getting professional knowledge in the IT field.",
    img: "/TestimonialImages/Mohit-It's one of the best institutes in MP for getting professional knowledge in the it filed.jpg"
  },
  {
    name: 'Nilu',
    role: 'Career Trainee',
    text: 'My overall experience is very good; the faculties are very helpful to me during training. Thank you, Miracle IT Career Academy.',
    img: '/TestimonialImages/nilu-My overall experience is very good; the faculties are very helpful to me during training. Thank you, Miracle IT Career Academy..jpg'
  },
  {
    name: 'Vinod',
    role: 'Full Stack Trainee',
    text: 'I had a great time during the full stack course. I look forward to recommending this course to my friends.',
    img: '/TestimonialImages/Vinod-I had a great time during the full stack course. I look forward to recommending this course to my friends..jpg'
  }
];

export default function DataAnalyticsExperience() {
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

        {/* Same Student Testimonials Slider Design as Main Home Landing Page */}
        <div className="proof-testimonials-slider-wrap" aria-label="Approved Student Testimonials and Verified Reviews">
          <div className="proof-testimonials-header">
            <span className="proof-slider-pill">
              <span className="ticker-pulse-dot" aria-hidden="true"></span>
              VERIFIED STUDENT TESTIMONIALS
            </span>
            <h3 className="proof-testimonials-title">Direct Feedback From Our Trainees</h3>
            <p className="proof-slider-sub">
              Genuine, verified reviews from students who leveled up their software engineering skills with our team
            </p>
            <div className="proof-testimonials-action-row">
              <Link href="#counselling-form" className="proof-feedback-btn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>Verify Trainee Feedback at Center</span>
              </Link>
            </div>
          </div>

          <div className="proof-testimonials-mask">
            <div className="proof-testimonials-track">
              {reviews.concat(reviews).map((rev, i) => (
                <article key={`${rev.name}-${i}`} className="proof-review-card">
                  <div className="proof-review-author">
                    <div className="proof-author-avatar-wrap">
                      <img src={rev.img} alt={rev.name} loading="lazy" className="proof-author-avatar" />
                    </div>
                    <div className="proof-author-meta">
                      <h4 className="proof-author-name">{rev.name}</h4>
                      <span className="proof-author-role">{rev.role}</span>
                    </div>
                  </div>
                  <div className="proof-review-content">
                    <div className="proof-review-top">
                      <div className="proof-stars-wrap" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, si) => (
                          <svg key={si} className="proof-star-svg" viewBox="0 0 20 20" aria-hidden="true" fill="#F59E0B">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="proof-review-badge">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Verified Review
                      </span>
                    </div>
                    <div className="proof-review-body">
                      <p className="proof-review-text">&ldquo;{rev.text}&rdquo;</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
