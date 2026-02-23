// ============================
// ALL PAGE TEMPLATES
// ============================
const Pages = {

    // ========== HOME PAGE ==========
    home: () => `
    <section class="hero" id="heroSection">
        <div class="hero-bg">
            <div class="hero-overlay"></div>
            <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=40&fm=webp" alt="School campus" class="hero-bg-img" fetchpriority="high">
        </div>
        <div class="hero-content">
            <div class="hero-badge fade-up">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <span>Excellence in Education Since Establishment</span>
            </div>
            <h1 class="hero-title fade-up d1">Nurturing <span class="text-gradient">Inquisitive Minds</span> &amp; Compassionate Hearts</h1>
            <p class="hero-subtitle fade-up d2">Each classroom is a laboratory of ideas where curiosity blooms and values take root. Together, let us celebrate learning that lights the way for a brighter, kinder world.</p>
            <div class="hero-buttons fade-up d3">
                <a href="#about" class="btn btn-primary" data-link>Discover More <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                <a href="#admission" class="btn btn-outline" data-link>Admissions Open <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a>
            </div>
            <div class="hero-stats fade-up d4">
                <div class="hero-stat">
                    <span class="counter" data-target="606">0</span><span class="counter-suffix">+</span>
                    <span class="hero-stat-label">Students</span>
                </div>
                <div class="hero-stat-divider"></div>
                <div class="hero-stat">
                    <span class="counter" data-target="22">0</span><span class="counter-suffix">+</span>
                    <span class="hero-stat-label">Expert Faculty</span>
                </div>
                <div class="hero-stat-divider"></div>
                <div class="hero-stat">
                    <span class="counter" data-target="17">0</span><span class="counter-suffix">+</span>
                    <span class="hero-stat-label">Years Legacy</span>
                </div>
                <div class="hero-stat-divider"></div>
                <div class="hero-stat">
                    <span class="counter" data-target="18">0</span><span class="counter-suffix"></span>
                    <span class="hero-stat-label">Classrooms</span>
                </div>
            </div>
        </div>
        <a href="#about" class="hero-scroll" data-link>
            <span>Scroll</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="bounce"><path d="M6 9l6 6 6-6"/></svg>
        </a>
    </section>

    <!-- QUICK INTRO -->
    <section class="section about-intro" id="aboutIntro">
        <div class="container">
            <div class="about-grid">
                <div class="about-images reveal">
                    <div class="about-img-main"><img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&q=30&fm=webp" alt="Students learning" loading="lazy" decoding="async"></div>
                    <div class="about-img-secondary"><img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=250&q=30&fm=webp" alt="School activity" loading="lazy" decoding="async"></div>
                    <div class="about-exp-badge"><span class="exp-num">17+</span><span class="exp-txt">Years of Excellence</span></div>
                </div>
                <div class="about-content reveal">
                    <span class="section-tag">About Our School</span>
                    <h2 class="section-title">Shaping Futures with <span class="highlight">Knowledge &amp; Values</span></h2>
                    <p>Daffodils English Medium School, Anandnagar Junction, Indapur, is a co-educational institution managed by Shri Pandurang Shikshan Prasarak Sanstha. We are dedicated to providing a holistic educational experience that nurtures every aspect of a child's development.</p>
                    <p>With 606+ students, 22 dedicated teachers, and 18 modern classrooms, we create an environment where every student discovers their unique potential.</p>
                    <div class="about-highlights">
                        <div class="about-hl"><div class="hl-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg></div><div><strong>State Board Affiliated</strong><br><small>Class I to X curriculum</small></div></div>
                        <div class="about-hl"><div class="hl-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg></div><div><strong>28:1 Student-Teacher Ratio</strong><br><small>Personalized attention for every child</small></div></div>
                        <div class="about-hl"><div class="hl-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><div><strong>Safe &amp; Secure Campus</strong><br><small>Complete safety measures</small></div></div>
                    </div>
                    <a href="#about" class="btn btn-primary" data-link>Read More <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                </div>
            </div>
        </div>
    </section>

    <!-- MVV STRIP -->
    <section class="section mvv-section">
        <div class="container">
            <div class="mvv-grid">
                <div class="mvv-card reveal"><div class="mvv-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div><h3>Our Mission</h3><p>To provide an enriching educational experience that empowers students with knowledge, skills, and values to become responsible global citizens.</p></div>
                <div class="mvv-card mvv-highlight reveal"><div class="mvv-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></div><h3>Our Vision</h3><p>To be a beacon of educational excellence, fostering an inclusive learning community where every child blooms to their fullest potential.</p></div>
                <div class="mvv-card reveal"><div class="mvv-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3v12"/><path d="M18 9a3 3 0 01-3 3H6"/><path d="M6 3h7a3 3 0 010 6H6"/></svg></div><h3>Our Values</h3><p>Integrity, respect, innovation, and compassion form the pillars of our institution. We nurture not just minds, but hearts.</p></div>
            </div>
        </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="section why-us">
        <div class="container">
            <div class="text-center reveal"><span class="section-tag center">Why Choose Us</span><h2 class="section-title">World-Class <span class="highlight">Facilities</span></h2></div>
            <div class="features-grid">
                <div class="feature-card reveal"><div class="f-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div><h4>Smart Classrooms</h4><p>4 Digiboards, 12 desktops, and LED displays for interactive learning</p></div>
                <div class="feature-card reveal"><div class="f-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7.5L14.5 2z"/><path d="M10 12l2 2 4-4"/></svg></div><h4>Digital Library</h4><p>Library with reading corner and internet-connected resources</p></div>
                <div class="feature-card reveal"><div class="f-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12l2 2 4-4"/></svg></div><h4>Computer Lab</h4><p>12 desktops with internet and all teachers computer-trained</p></div>
                <div class="feature-card reveal"><div class="f-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><path d="M6 1v3M10 1v3M14 1v3"/></svg></div><h4>Safe Environment</h4><p>CWSN-friendly facilities, clean sanitation &amp; drinking water</p></div>
                <div class="feature-card reveal"><div class="f-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg></div><h4>Sports Ground</h4><p>Spacious grounds for cricket, athletics, and outdoor sports</p></div>
                <div class="feature-card reveal"><div class="f-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg></div><h4>Qualified Staff</h4><p>22 teachers including 9 post-graduates and 12 graduates</p></div>
            </div>
        </div>
    </section>

    <!-- CTA STRIP -->
    <section class="section cta-strip">
        <div class="container">
            <div class="cta-content reveal">
                <h2>Admissions Open for 2025-26</h2>
                <p>Give your child the gift of quality education. Limited seats available.</p>
                <a href="#admission" class="btn btn-white" data-link>Apply Now <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
            </div>
        </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section testimonials-section">
        <div class="container">
            <div class="text-center reveal"><span class="section-tag center">Testimonials</span><h2 class="section-title">What <span class="highlight">Parents Say</span></h2></div>
            <div class="testimonial-grid">
                <div class="testimonial-card reveal">
                    <div class="t-stars">${'&#9733;'.repeat(5)}</div>
                    <p>"Daffodils has been a wonderful experience for our child. The teachers are caring and dedicated. We've seen remarkable growth in confidence and academic performance."</p>
                    <div class="t-author"><div class="t-avatar">RS</div><div><strong>Rajesh Sharma</strong><small>Parent of Grade V Student</small></div></div>
                </div>
                <div class="testimonial-card reveal">
                    <div class="t-stars">${'&#9733;'.repeat(5)}</div>
                    <p>"The school provides excellent facilities and a safe environment. The extracurricular activities have helped my daughter develop a well-rounded personality."</p>
                    <div class="t-author"><div class="t-avatar">PP</div><div><strong>Priya Patel</strong><small>Parent of Grade III Student</small></div></div>
                </div>
                <div class="testimonial-card reveal">
                    <div class="t-stars">${'&#9733;'.repeat(5)}</div>
                    <p>"We are truly grateful for the nurturing environment. The individual attention each child receives is remarkable. Our son looks forward to school every day!"</p>
                    <div class="t-author"><div class="t-avatar">AD</div><div><strong>Amit Deshmukh</strong><small>Parent of KG-II Student</small></div></div>
                </div>
            </div>
        </div>
    </section>`,

    // ========== ABOUT PAGE ==========
    about: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Know Us Better</span><h1>About Our School</h1><p>A journey of excellence in education since our establishment</p></div></section>
    <section class="section">
        <div class="container">
            <div class="about-grid">
                <div class="about-images reveal">
                    <div class="about-img-main"><img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&q=30&fm=webp" alt="Students" loading="lazy" decoding="async"></div>
                    <div class="about-img-secondary"><img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=250&q=30&fm=webp" alt="Activity" loading="lazy" decoding="async"></div>
                    <div class="about-exp-badge"><span class="exp-num">17+</span><span class="exp-txt">Years</span></div>
                </div>
                <div class="about-content reveal">
                    <span class="section-tag">Our Story</span>
                    <h2 class="section-title">Daffodils English Medium School <span class="highlight">Junction</span></h2>
                    <p>Located in the heart of Anandnagar Junction, Indapur, Pune district, Daffodils English Medium School is a co-educational institution managed by Shri Pandurang Shikshan Prasarak Sanstha (SPSS). Established over 17 years ago, we have grown from a small school into a thriving educational institution serving the rural community.</p>
                    <p>Our school is affiliated to the State Board and offers education from Class I to Class X. With 606 students, 22 dedicated teachers, and 18 well-equipped classrooms, we provide a comprehensive learning experience that blends academic rigor with character development.</p>
                    <p>As a Private Unaided (Recognized) institution, we take pride in maintaining high educational standards while keeping education accessible to all sections of society in our rural community.</p>
                </div>
            </div>
            <div class="stats-strip reveal">
                <div class="stat-item"><span class="stat-num">606</span><span>Total Students</span></div>
                <div class="stat-item"><span class="stat-num">22</span><span>Teachers</span></div>
                <div class="stat-item"><span class="stat-num">18</span><span>Classrooms</span></div>
                <div class="stat-item"><span class="stat-num">28:1</span><span>Student-Teacher Ratio</span></div>
                <div class="stat-item"><span class="stat-num">5</span><span>Other Rooms</span></div>
            </div>
        </div>
    </section>
    <section class="section bg-light">
        <div class="container">
            <div class="text-center reveal"><span class="section-tag center">Enrollment Details</span><h2 class="section-title">Student <span class="highlight">Strength</span></h2></div>
            <div class="enrollment-grid">
                <div class="enroll-card reveal"><h4>Classes I - V</h4><div class="enroll-num">329</div><span>Primary Students</span></div>
                <div class="enroll-card reveal"><h4>Classes VI - VIII</h4><div class="enroll-num">176</div><span>Middle School</span></div>
                <div class="enroll-card reveal"><h4>Classes IX - XII</h4><div class="enroll-num">101</div><span>Secondary Students</span></div>
            </div>
        </div>
    </section>`,

    // ========== TRUSTEE MESSAGE ==========
    'trustee-message': () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Leadership</span><h1>Trustee's Message</h1><p>A word from the leadership of Shri Pandurang Shikshan Prasarak Sanstha</p></div></section>
    <section class="section">
        <div class="container">
            <div class="message-layout reveal">
                <div class="message-photo">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=350&q=30&fm=webp" alt="Trustee" loading="lazy" decoding="async">
                    <div class="message-name-card"><h3>Honorable Trustee</h3><span>Shri Pandurang Shikshan Prasarak Sanstha</span></div>
                </div>
                <div class="message-content">
                    <div class="quote-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.15"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg></div>
                    <p>Dear Parents and Students,</p>
                    <p>It is with immense pride and gratitude that I welcome you to Daffodils English Medium School. Our institution, run under the aegis of Shri Pandurang Shikshan Prasarak Sanstha, was founded with a singular vision: to provide quality English medium education to the children of our community.</p>
                    <p>Education is the most powerful tool to transform lives and build a better tomorrow. At Daffodils, we are committed to providing not just academic knowledge, but also instilling values of integrity, discipline, and compassion in every child who walks through our doors.</p>
                    <p>Over the past 17 years, we have witnessed hundreds of students grow from curious children into confident young adults. This transformation is made possible by our dedicated team of teachers, supportive parents, and most importantly, our hardworking students.</p>
                    <p>Our trust remains steadfast in its commitment to continuously improve our infrastructure, teaching methodologies, and facilities. We have invested in digital learning tools, computer labs, and modern classrooms because we believe our rural students deserve the same quality of education as any urban school.</p>
                    <p>I encourage every parent to be an active partner in their child's educational journey. Together, we can ensure that every child at Daffodils reaches their fullest potential.</p>
                    <p class="message-sign">With warm regards,<br><strong>Honorable Trustee</strong><br><em>Shri Pandurang Shikshan Prasarak Sanstha</em></p>
                </div>
            </div>
        </div>
    </section>`,

    // ========== PRINCIPAL MESSAGE ==========
    'principal-message': () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Leadership</span><h1>Principal's Message</h1><p>Words of guidance from our school principal</p></div></section>
    <section class="section">
        <div class="container">
            <div class="message-layout reveal">
                <div class="message-photo">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=350&q=30&fm=webp" alt="Principal" loading="lazy" decoding="async">
                    <div class="message-name-card"><h3>School Principal</h3><span>Daffodils English Medium School</span></div>
                </div>
                <div class="message-content">
                    <div class="quote-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.15"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg></div>
                    <p>Dear Students and Parents,</p>
                    <p>At Daffodils English Medium School, Junction, we nurture inquisitive minds and compassionate hearts. Each classroom is a laboratory of ideas where curiosity blooms and values take root. Together, let us celebrate learning that lights the way for a brighter, kinder world.</p>
                    <p>Our approach to education goes beyond textbooks. We believe in developing the whole child - intellectually, emotionally, socially, and physically. Our curriculum is designed to challenge students while providing the support they need to succeed.</p>
                    <p>With a team of 22 highly qualified and dedicated teachers, including 9 post-graduates, we ensure that every student receives personalized attention. Our student-teacher ratio of 28:1 allows us to understand each child's unique learning style and potential.</p>
                    <p>We have embraced technology in education with our smart classrooms, computer lab, and digital learning tools. Our students are being prepared not just for examinations, but for the challenges of the 21st century.</p>
                    <p>I invite every parent to visit our school and experience the Daffodils difference firsthand. Together, let us shape a future that our children deserve.</p>
                    <p class="message-sign">Warm regards,<br><strong>Principal</strong><br><em>Daffodils English Medium School, Junction</em></p>
                </div>
            </div>
        </div>
    </section>`,

    // ========== VISION & MISSION ==========
    'vision-mission': () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Our Purpose</span><h1>Vision &amp; Mission</h1><p>Guiding principles that drive everything we do</p></div></section>
    <section class="section">
        <div class="container">
            <div class="vm-grid">
                <div class="vm-card reveal">
                    <div class="vm-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></div>
                    <h2>Our Vision</h2>
                    <p>To be a beacon of educational excellence in the Indapur region, fostering an inclusive learning community where every child blooms to their fullest potential with curiosity, creativity, and compassion.</p>
                    <ul class="vm-list">
                        <li>Create lifelong learners who are prepared for the future</li>
                        <li>Bridge the urban-rural education gap through quality teaching</li>
                        <li>Build a nurturing environment that celebrates diversity</li>
                        <li>Develop responsible citizens who contribute to society</li>
                    </ul>
                </div>
                <div class="vm-card reveal">
                    <div class="vm-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
                    <h2>Our Mission</h2>
                    <p>To provide an enriching, English medium educational experience that empowers students with knowledge, skills, and values to become responsible global citizens and lifelong learners.</p>
                    <ul class="vm-list">
                        <li>Deliver quality education from Nursery through Class X</li>
                        <li>Integrate technology with traditional teaching methods</li>
                        <li>Foster holistic development - academic, physical, and emotional</li>
                        <li>Maintain affordable education accessible to all families</li>
                    </ul>
                </div>
            </div>
            <div class="values-section reveal">
                <h2 class="section-title text-center">Our Core <span class="highlight">Values</span></h2>
                <div class="values-grid">
                    <div class="value-item"><strong>Integrity</strong><p>Honesty and ethical behavior in everything we do</p></div>
                    <div class="value-item"><strong>Excellence</strong><p>Striving for the highest standards in education</p></div>
                    <div class="value-item"><strong>Respect</strong><p>Valuing every individual and their unique potential</p></div>
                    <div class="value-item"><strong>Innovation</strong><p>Embracing new methods and technology in learning</p></div>
                    <div class="value-item"><strong>Compassion</strong><p>Caring for each other and the community</p></div>
                    <div class="value-item"><strong>Discipline</strong><p>Building character through self-regulation</p></div>
                </div>
            </div>
        </div>
    </section>`,

    // ========== ACADEMICS ==========
    academics: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Learning Programs</span><h1>Academics</h1><p>Comprehensive curriculum designed for holistic development</p></div></section>
    <section class="section">
        <div class="container">
            <div class="text-center reveal"><span class="section-tag center">Our Programs</span><h2 class="section-title">Academic <span class="highlight">Wings</span></h2></div>
            <div class="academics-grid">
                <div class="acad-card reveal">
                    <div class="acad-img"><img src="https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=350&q=30&fm=webp" alt="Pre-Primary" loading="lazy" decoding="async"><span class="acad-badge">Nursery - KG II</span></div>
                    <div class="acad-body"><h3>Pre-Primary Wing</h3><p>A nurturing environment with play-based learning, sensory activities, and foundational skills development.</p><ul><li>Activity-Based Learning</li><li>Creative Play Sessions</li><li>Language Development</li><li>Motor Skills Building</li></ul></div>
                </div>
                <div class="acad-card reveal">
                    <div class="acad-img"><img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=350&q=30&fm=webp" alt="Primary" loading="lazy" decoding="async"><span class="acad-badge">Grade I - V</span></div>
                    <div class="acad-body"><h3>Primary Wing</h3><p>Building strong academic foundations with 329 students in integrated learning approaches.</p><ul><li>STEM Integration</li><li>Reading Programs</li><li>Holistic Assessment</li><li>Digital Learning</li></ul></div>
                </div>
                <div class="acad-card reveal">
                    <div class="acad-img"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=350&q=30&fm=webp" alt="Middle School" loading="lazy" decoding="async"><span class="acad-badge">Grade VI - VIII</span></div>
                    <div class="acad-body"><h3>Middle School Wing</h3><p>Advanced academics with 176 students focusing on subject specialization and critical thinking.</p><ul><li>Subject Specialization</li><li>Project-Based Learning</li><li>Lab Practicals</li><li>Competitive Exam Prep</li></ul></div>
                </div>
                <div class="acad-card reveal">
                    <div class="acad-img"><img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=350&q=30&fm=webp" alt="Secondary" loading="lazy" decoding="async"><span class="acad-badge">Grade IX - X</span></div>
                    <div class="acad-body"><h3>Secondary Wing</h3><p>Board exam preparation with 101 students, focused coaching, and career guidance programs.</p><ul><li>Board Exam Preparation</li><li>Career Counselling</li><li>Intensive Practice</li><li>Scholarship Guidance</li></ul></div>
                </div>
            </div>
        </div>
    </section>
    <section class="section bg-light">
        <div class="container">
            <div class="text-center reveal"><span class="section-tag center">Academic Calendar</span><h2 class="section-title">Key <span class="highlight">Dates</span></h2></div>
            <div class="calendar-grid">
                <div class="cal-item reveal"><div class="cal-month">Jun</div><div><strong>School Reopening</strong><p>New academic session begins</p></div></div>
                <div class="cal-item reveal"><div class="cal-month">Aug</div><div><strong>Independence Day</strong><p>Flag hoisting &amp; cultural programs</p></div></div>
                <div class="cal-item reveal"><div class="cal-month">Sep</div><div><strong>First Term Exams</strong><p>Unit tests and assessments</p></div></div>
                <div class="cal-item reveal"><div class="cal-month">Oct</div><div><strong>Diwali Break</strong><p>Festival holidays</p></div></div>
                <div class="cal-item reveal"><div class="cal-month">Dec</div><div><strong>Annual Sports Day</strong><p>Inter-house competitions</p></div></div>
                <div class="cal-item reveal"><div class="cal-month">Jan</div><div><strong>Republic Day</strong><p>National celebration at school</p></div></div>
                <div class="cal-item reveal"><div class="cal-month">Feb</div><div><strong>Annual Gathering</strong><p>Cultural fest and prize distribution</p></div></div>
                <div class="cal-item reveal"><div class="cal-month">Mar</div><div><strong>Final Examinations</strong><p>Annual exams and board exams</p></div></div>
            </div>
        </div>
    </section>`,

    // ========== INFRASTRUCTURE ==========
    infrastructure: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Our Campus</span><h1>Infrastructure</h1><p>State-of-the-art facilities for the best learning experience</p></div></section>
    <section class="section">
        <div class="container">
            <div class="infra-stats reveal">
                <div class="infra-stat"><span>18</span>Classrooms</div>
                <div class="infra-stat"><span>5</span>Other Rooms</div>
                <div class="infra-stat"><span>12</span>Desktops</div>
                <div class="infra-stat"><span>4</span>Digiboards</div>
                <div class="infra-stat"><span>3</span>LED Displays</div>
            </div>
            <div class="infra-grid">
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div><h4>Smart Classrooms</h4><p>18 classrooms equipped with 4 digiboards and 3 LED displays for interactive digital learning</p></div>
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 16V7a2 2 0 00-2-2H6a2 2 0 00-2 2v9m16 0H4m16 0l1.28 2.55A1 1 0 0120.39 21H3.61a1 1 0 01-.89-1.45L4 16"/></svg></div><h4>Computer Lab</h4><p>12 desktops, 1 laptop with internet, scanner, and 3 printers for complete digital literacy</p></div>
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg></div><h4>Library &amp; Reading Corner</h4><p>Extensive book collection with a dedicated reading corner for self-study and research</p></div>
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div><h4>Sanitation Facilities</h4><p>4 boys toilets, 6 girls toilets, and 1 CWSN toilet with hand wash stations</p></div>
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg></div><h4>Internet Connectivity</h4><p>High-speed internet facility available for students and teachers</p></div>
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div><h4>Power Backup</h4><p>Generator backup ensuring uninterrupted learning sessions</p></div>
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><h4>Safety Measures</h4><p>Comprehensive safety protocols and secure campus environment</p></div>
                <div class="infra-card reveal"><div class="infra-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div><h4>Drinking Water</h4><p>Clean and safe drinking water facility available throughout the campus</p></div>
            </div>
        </div>
    </section>`,

    // ========== CLASSROOMS ==========
    classrooms: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Infrastructure</span><h1>Our Classrooms</h1><p>Modern learning spaces designed for interactive education</p></div></section>
    <section class="section">
        <div class="container">
            <div class="classroom-intro reveal">
                <div class="classroom-img"><img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=30&fm=webp" alt="Classroom" loading="lazy" decoding="async"></div>
                <div class="classroom-info">
                    <h2 class="section-title">18 Modern <span class="highlight">Classrooms</span></h2>
                    <p>Our classrooms are designed to create an optimal learning environment. With a student-classroom ratio of 34:1, each room is spacious enough to facilitate both individual and group learning activities.</p>
                    <div class="classroom-features">
                        <div class="cf"><strong>4 Digiboards</strong><p>Interactive digital boards for multimedia teaching</p></div>
                        <div class="cf"><strong>3 LED Displays</strong><p>Large screen displays for visual learning content</p></div>
                        <div class="cf"><strong>5 Additional Rooms</strong><p>Dedicated spaces for labs, library, and activities</p></div>
                        <div class="cf"><strong>Well-Ventilated</strong><p>Natural light and proper airflow in every room</p></div>
                    </div>
                </div>
            </div>
        </div>
    </section>`,

    // ========== GROUNDS ==========
    grounds: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Infrastructure</span><h1>School Grounds</h1><p>Open spaces for sports, play, and physical development</p></div></section>
    <section class="section">
        <div class="container">
            <div class="classroom-intro reveal">
                <div class="classroom-img"><img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=30&fm=webp" alt="Sports Ground" loading="lazy" decoding="async"></div>
                <div class="classroom-info">
                    <h2 class="section-title">Spacious <span class="highlight">Sports Grounds</span></h2>
                    <p>Our school boasts expansive grounds that serve as the arena for physical education, sports training, and recreational activities. We believe physical fitness is as important as academic excellence.</p>
                    <div class="classroom-features">
                        <div class="cf"><strong>Cricket Pitch</strong><p>Full-size ground for cricket practice and matches</p></div>
                        <div class="cf"><strong>Athletics Track</strong><p>Running track for sprints and long-distance events</p></div>
                        <div class="cf"><strong>Outdoor Games</strong><p>Volleyball, kabaddi, kho-kho facilities</p></div>
                        <div class="cf"><strong>Assembly Ground</strong><p>Large open area for morning assembly and events</p></div>
                    </div>
                </div>
            </div>
        </div>
    </section>`,

    // ========== ACTIVITIES ==========
    activities: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Beyond Academics</span><h1>Activities</h1><p>Discover, explore, and excel beyond the classroom</p></div></section>
    <section class="section">
        <div class="container">
            <div class="activities-wrapper">
                <div class="act-left reveal">
                    <span class="section-tag">Extracurricular</span>
                    <h2 class="section-title">Holistic <span class="highlight">Development</span></h2>
                    <p>We believe education extends beyond textbooks. Our extracurricular programs help students discover passions and develop well-rounded personalities.</p>
                    <div class="act-tabs"><button class="act-tab active" data-tab="sports">Sports</button><button class="act-tab" data-tab="cultural">Cultural</button><button class="act-tab" data-tab="clubs">Clubs</button></div>
                    <div class="act-content active" id="sports"><div class="act-list"><span>Cricket</span><span>Athletics</span><span>Kabaddi</span><span>Kho-Kho</span><span>Volleyball</span><span>Chess</span></div></div>
                    <div class="act-content" id="cultural"><div class="act-list"><span>Music &amp; Singing</span><span>Drama</span><span>Art &amp; Craft</span><span>Dance</span><span>Elocution</span><span>Essay Writing</span></div></div>
                    <div class="act-content" id="clubs"><div class="act-list"><span>Eco Club</span><span>Science Club</span><span>Math Club</span><span>Literary Club</span><span>Social Service</span><span>Health Club</span></div></div>
                </div>
                <div class="act-right reveal">
                    <div class="act-gallery">
                        <div class="act-img act-img-large"><img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400&q=30&fm=webp" alt="Sports" loading="lazy" decoding="async"><div class="act-overlay">Annual Sports Day</div></div>
                        <div class="act-img"><img src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=300&q=30&fm=webp" alt="Cultural" loading="lazy" decoding="async"><div class="act-overlay">Cultural Fest</div></div>
                        <div class="act-img"><img src="https://images.unsplash.com/photo-1560785496-3c9d27877182?w=300&q=30&fm=webp" alt="Art" loading="lazy" decoding="async"><div class="act-overlay">Art Exhibition</div></div>
                    </div>
                </div>
            </div>
        </div>
    </section>`,

    // ========== ACHIEVEMENTS ==========
    achievements: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Our Pride</span><h1>Achievements</h1><p>Celebrating excellence across academics, sports, and beyond</p></div></section>
    <section class="section">
        <div class="container">
            <div class="achieve-grid">
                <div class="achieve-card reveal"><div class="achieve-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg></div><h3>Academic Excellence</h3><p>Consistently outstanding results with numerous merit positions in board examinations. Our students have secured top ranks at district level.</p></div>
                <div class="achieve-card reveal"><div class="achieve-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 010-5C7 4 9 8 9 8h6s2-4 4.5-4a2.5 2.5 0 010 5H18l-6 13L6 9z"/></svg></div><h3>Sports Champions</h3><p>Winners at taluka and district level competitions in cricket, kabaddi, athletics, and kho-kho. Our students represent the school with pride.</p></div>
                <div class="achieve-card reveal"><div class="achieve-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div><h3>Cultural Triumphs</h3><p>Recognition and awards in inter-school cultural competitions, science exhibitions, and literary events across the Indapur taluka.</p></div>
                <div class="achieve-card reveal"><div class="achieve-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><h3>100% Computer Literacy</h3><p>All 22 teachers are computer-trained, making us one of the most digitally progressive schools in the rural Indapur region.</p></div>
            </div>
        </div>
    </section>`,

    // ========== ADMISSION ==========
    admission: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Join Us</span><h1>Admissions</h1><p>Begin your child's journey towards excellence</p></div></section>
    <section class="section">
        <div class="container">
            <div class="admission-wrapper">
                <div class="adm-info reveal">
                    <span class="section-tag">Admissions Open 2025-26</span>
                    <h2 class="section-title">Available <span class="highlight">Seats</span></h2>
                    <p>Limited seats available for the upcoming academic session.</p>
                    <div class="seats-grid">
                        <div class="seat-card"><div class="seat-class">Nursery</div><div class="seat-num">60 <small>Seats</small></div></div>
                        <div class="seat-card"><div class="seat-class">KG - I</div><div class="seat-num">60 <small>Seats</small></div></div>
                        <div class="seat-card"><div class="seat-class">KG - II</div><div class="seat-num">60 <small>Seats</small></div></div>
                        <div class="seat-card"><div class="seat-class">Grade I - VIII</div><div class="seat-num">45 <small>Each</small></div></div>
                    </div>
                    <h3>Admission Process</h3>
                    <div class="steps">
                        <div class="step"><div class="step-n">1</div><div><strong>Enquiry &amp; Registration</strong><p>Visit the school or fill the online form</p></div></div>
                        <div class="step"><div class="step-n">2</div><div><strong>Interaction Session</strong><p>Parent-student interaction with counselor</p></div></div>
                        <div class="step"><div class="step-n">3</div><div><strong>Document Submission</strong><p>Submit required documents</p></div></div>
                        <div class="step"><div class="step-n">4</div><div><strong>Confirmation</strong><p>Fee payment and admission confirmation</p></div></div>
                    </div>
                </div>
                <div class="adm-form-wrap reveal">
                    <div class="adm-form-card">
                        <h3>Enquiry Form</h3>
                        <p>Fill in the details and we'll get back to you shortly.</p>
                        <form id="admissionForm" class="adm-form">
                            <div class="fg"><label>Student's Name *</label><input type="text" name="student_name" placeholder="Full name" required></div>
                            <div class="fg-row">
                                <div class="fg"><label>Parent's Name *</label><input type="text" name="parent_name" placeholder="Parent/Guardian" required></div>
                                <div class="fg"><label>Phone *</label><input type="tel" name="phone" placeholder="+91 XXXXX XXXXX" required></div>
                            </div>
                            <div class="fg"><label>Email *</label><input type="email" name="email" placeholder="your@email.com" required></div>
                            <div class="fg-row">
                                <div class="fg"><label>Class Applied For *</label><select name="class_applied" required><option value="">Select</option><option>Nursery</option><option>KG-I</option><option>KG-II</option><option>Grade I</option><option>Grade II</option><option>Grade III</option><option>Grade IV</option><option>Grade V</option><option>Grade VI</option><option>Grade VII</option><option>Grade VIII</option></select></div>
                                <div class="fg"><label>Year</label><select name="year"><option>2025-26</option><option>2026-27</option></select></div>
                            </div>
                            <div class="fg"><label>Message</label><textarea name="message" rows="3" placeholder="Any queries..."></textarea></div>
                            <button type="submit" class="btn btn-primary btn-full" id="submitBtn">Submit Enquiry <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button>
                            <p class="form-note" id="formStatus"></p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>`,

    // ========== CONTACT ==========
    contact: () => `
    <section class="page-hero"><div class="page-hero-content"><span class="page-hero-tag">Reach Out</span><h1>Contact Us</h1><p>We'd love to hear from you</p></div></section>
    <section class="section">
        <div class="container">
            <div class="contact-grid">
                <div class="contact-card reveal"><div class="c-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div><h4>Visit Us</h4><p>Daffodils English Medium School<br>Anandnagar Junction, Indapur<br>Pune, Maharashtra 413114</p></div>
                <div class="contact-card reveal"><div class="c-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg></div><h4>Call Us</h4><p>+91 XXXXX XXXXX<br>+91 XXXXX XXXXX</p></div>
                <div class="contact-card reveal"><div class="c-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div><h4>Email Us</h4><p>info@spssdaffodils.org<br>admissions@spssdaffodils.org</p></div>
                <div class="contact-card reveal"><div class="c-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><h4>School Hours</h4><p>Mon - Sat: 8:00 AM - 3:00 PM<br>Office: 9:00 AM - 5:00 PM</p></div>
            </div>
            <div class="contact-map reveal">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3793.5!2d75.02!3d18.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDA5JzAwLjAiTiA3NcKwMDEnMTIuMCJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="400" style="border:0;border-radius:16px" allowfullscreen loading="lazy" title="School Location"></iframe>
            </div>
        </div>
    </section>`
};
