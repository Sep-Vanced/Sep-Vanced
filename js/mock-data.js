const mockData = {
    personal: {
        name: "Joseph M. Mangubat",
        nickname: "Sep",
        title: "Web Developer",
        description: "I am a fresh graduate with a Bachelor's degree in Information Technology and an intermediate level of experience in both front-end and back-end development.",
        email: "joseph.mangubat87@gmail.com",
        phone: "*63 961 4615 206",
        location: "Naulo, Santa Cruz, Zambales, Philippines, 2213",
        social: {
            github: "https://github.com/Sep-Vanced",
            jobstreet: "https://ph.jobstreet.com/profile/me",
            facebook: "https://www.facebook.com/joseph.menor.mangubat.2025"
        }
    },
    
    projects: [
        title: 
        {
                id: 1,
                title: "MED-COUNT: An automates Web-based platform for medical supplies of PRMMH.",
                description: "Thesis - Capstone Project",
                technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
                image: "img/medcount.png",
                github: "https://github.com/Sep-Vanced/MED-COUNT.git",
                demo: "https://sep-vanced.github.io/MED-COUNT/",
                status: "Completed"
            },
            {
                id: 2,
                title: "Research and Development website",
                description: "On the Job Trainee - Project",
                technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "PHPMailer", "MySQL"],
                image: "img/RandD.png",
                github: "https://github.com/Sep-Vanced/Research_University_Office.git",
                demo: "https://sep-vanced.github.io/Research_University_Office/",
                status: "Completed"
            },
            {
                id: 3,
                title: "Sep-Vanced",
                description: "My Portfolio",
                technologies: ["HTML5", "CSS3", "JavaScriptES6+", "PHP8+", "PHPMailer", "MySQL", "JSON API"],
                image: "img/sep-vanced.png",
                github: "https://github.com/Sep-Vanced/Sep-Portfolio",
                demo: "https://Sep-Portfolio.sep-vanced.com",
                status: "In progress"
            }
    ],

    skills: {
        frontend: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "JavaScriptES6+", "React"],
        backend: ["Node.js", "Python", "PHP", "PHP8+", "PHPMailer", "JSON API" "RESTful APIs"],
        database: ["MongoDB", "MySQL", "PHPmyAdmin"],
        tools: ["Git", "VS Code", "Sublime text"]
    },

    experience: [
        {
            id: 1,
            title: "On the JOb Trainee",
            company: "President Ramon Magsaysay State University",
            period: "January - May, 2025",
            description: "Assisted in creating client websites, learned industry best practices, and gained hands-on experience with various web technologies."
        }
    ],

    education: [
        {
            id: 1,
            degree: "Bachelor of Science in Information Technology",
            school: "President Ramon Magsaysay State University",
            period: "2021 - 2025",
            description: "Specialized in web development and software engineering with focus on modern programming languages and frameworks."
        }
    ]
};

window.mockData = mockData;