const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const skills = [
  "React.js, JavaScript & TypeScript",
  "PHP & Laravel",
  "Node.js & Express.js",
  "MySQL, SQL & Prisma ORM",
  "HTML5, CSS3, Tailwind & Bootstrap",
  "REST APIs & JWT Authentication",
  "AI & Machine Learning Fundamentals",
  "Git, GitHub, Networking & IT Support",
];

const achievements = [
  {
    title: "Jet Ministries Website (Flagship Project)",
    desc: "Built a full-stack ministry website with React, Node.js, Express.js, Prisma ORM, and MySQL featuring responsive design, authentication, events management, gallery, and backend API integration.",
  },
  {
    title: "Student Data Verification (SDV)",
    desc: "Developed features for the Student Data Verification System (React, Node.js, MySQL) to verify student records, identify duplicate and ghost learners, and improve government funding accuracy.",
  },
  {
    title: "ElimuTrees & EEMS (Team Projects)",
    desc: "Contributed frontend design and mobile frontend design for the Ministry of Education's school tree-planting platform (ElimuTrees) and Education Emergency Management System (EEMS).",
  },
  {
    title: "Innovation Workshops — Save the Children",
    desc: "Participated in technology and innovation workshops focused on digital solutions for education and community impact.",
  },
  {
    title: "Database Modeling & Prisma ORM",
    desc: "Designed structured relational databases, normalization schemas, and persistent queries using MySQL, SQL, and Prisma ORM.",
  },
  {
    title: "Freelance Web Development & Responsive Apps",
    desc: "Build portfolio websites for clients and engineer responsive web applications with clean UI, accessible layouts, and modern frameworks.",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="min-h-screen flex items-center bg-muted/30 border-b border-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-primary font-medium tracking-widest text-sm uppercase">
            What I've Done
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
            Portfolio
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A snapshot of my journey — from fundamentals to building real things on the internet.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Resume card ── */}
          <div className="bg-background rounded-2xl border border-border p-8 shadow-sm space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-foreground">Mjomba Agnes Wasai</h3>
                <p className="text-primary font-medium text-sm mt-0.5">
                  Software Developer · Full-Stack Developer · AI &amp; ML
                </p>
              </div>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                Available
              </span>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed">
              Motivated Information Technology graduate of KCA University with hands-on experience in
              full-stack development, Artificial Intelligence, and Machine Learning fundamentals.
              Proficient in React, Node.js, PHP, Laravel, JavaScript, HTML, CSS, SQL, MySQL, Prisma
              ORM, and Git. Completed internships with the Ministry of Education and Save the
              Children.
            </p>

            {/* Skills */}
            <div>
              <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
                Technical Proficiencies
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-muted/60 border border-border/60 hover:border-primary/40 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-foreground leading-snug">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wide">
                Education &amp; Coursework
              </h4>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">KCA University</p>
                  <p className="text-muted-foreground text-xs">
                    Diploma in Information Technology (Sep 2024 – Nov 2026)
                  </p>
                  <p className="text-muted-foreground text-xs mt-1">
                    Relevant Coursework: Software Engineering, Web Design and Development, Database
                    Systems, Operating Systems, System Analysis and Design, Data Structures and
                    Algorithms, Java Programming, Network Design and Setup, Structured Cabling, AI.
                  </p>
                </div>
              </div>
            </div>

            {/* Download */}
            <a
              href="/Wasai_Mjomba_CV.pdf"
              download="Wasai_Mjomba_CV.pdf"
              className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
            >
              <DownloadIcon /> Download Resume PDF
            </a>
          </div>

          {/* ── Achievements ── */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground">Achievements & Projects</h3>
            {achievements.map((a, i) => (
              <div
                key={i}
                className="group bg-background rounded-xl border border-border p-5 hover:border-primary/30 hover:shadow-md transition-all duration-200 cursor-default"
              >
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                      {a.title}
                    </h4>
                    <p className="text-muted-foreground text-xs leading-relaxed mt-1">{a.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}