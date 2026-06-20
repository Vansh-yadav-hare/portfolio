export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate?: string;
  score?: string;
  description?: string;
}

export const education: Education[] = [
  {
    id: "btech-cse",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "JSS Academy of Technical Education",
    location: "Noida, India",
    startDate: "2023-08",
    endDate: "Present",
    score: "SGPA: 8.23",
    description: "Core Coursework: Data Structures and Algorithms, Operating Systems, Database Management Systems, Computer Networks, Object-Oriented Programming"
  },
  {
    id: "senior-secondary",
    degree: "Senior Secondary Education (Class XII)",
    institution: "Saint Vivekanand Sr. Sec. Public School",
    location: "India",
    startDate: "Completed",
    score: "Percentage: 95.2%",
    description: "Major: Mathematics, Physics, Chemistry, Computer Science"
  },
  {
    id: "secondary",
    degree: "High School Education (Class X)",
    institution: "Saint Vivekanand Sr. Sec. Public School",
    location: "India",
    startDate: "Completed",
    score: "Percentage: 92%"
  }
];
