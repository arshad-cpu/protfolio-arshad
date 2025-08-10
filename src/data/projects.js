
export const projects = [
  {
    id: 'parking-system',
    title: 'Enterprise Parking System',
    short: 'Full-stack parking management app with QR-based check-in.',
    description: 'A complete parking management system for multiple lots with QR-based entry/exit, payments, and admin dashboards.',
    problem: 'Manual parking checks, slow entry process, and lack of occupancy data.',
    approach: 'Built Spring Boot microservices for auth, payments, and reporting. React admin panel with real-time occupancy using WebSocket. MySQL for persistence.',
    results: ['Reduced average entry time from 25s to 6s', 'Increased parking revenue by 16% in first quarter', 'Handled 5k monthly active users'],
    tech: ['Spring Boot', 'React', 'MySQL', 'WebSocket', 'Docker'],
    images: ['/screenshots/parking-1.png','/screenshots/parking-2.png'],
    video: 'https://www.youtube.com/watch?v=VIDEO_ID'
  },
  {
    id: 'grocery-delivery',
    title: 'Smart Grocery Delivery',
    short: 'Microservices grocery delivery platform.',
    description: 'Microservices-based ordering platform with delivery tracking and Razorpay integration.',
    problem: 'Slow manual dispatching and poor customer updates.',
    approach: 'Designed microservices for order, inventory, and delivery. Implemented push notifications and live delivery tracking.',
    results: ['Order dispatch time reduced by 40%', 'Customer satisfaction 4.6/5', 'Handled peak load of 120 orders/min'],
    tech: ['Spring Boot', 'React', 'Docker', 'Razorpay'],
    images: ['/screenshots/grocery-1.png','/screenshots/grocery-2.png'],
    video: 'https://www.youtube.com/watch?v=VIDEO_ID'
  },
  {
    id: 'Siam-Makro-Website',
    title: "Siam Makro Website",
    short: 'Microservices grocery store platform.',
    description: "A retail giant's online presence with real-time inventory and order tracking, built with ReactJS and Spring Boot backend.",
    tech: ["ReactJS", "Spring Boot", "MySQL", "REST API"],
    image: "/images/siam-makro.png", // place your screenshot in public/images
    caseStudy: {
      problem: "Client needed a scalable, real-time e-commerce platform for a large retail chain.",
      approach: "Developed a microservice-based architecture with ReactJS frontend, Spring Boot backend, and optimized database queries for fast responses.",
      results: "Improved online sales by 32% and reduced page load time to under 1.5 seconds."
    },
    liveLink: "https://siam-makro-demo.com",
    githubLink: "https://github.com/yourusername/siam-makro"
  },
  {
    id: 'user-management-system',
    title: "User Management System",
    short: 'Microservices user management platform.',
    description: "A full-featured user registration, authentication, and role-based access control system.",
    tech: ["ReactJS", "Spring Boot", "JWT", "PostgreSQL"],
    image: "/images/user-management.png",
    caseStudy: {
      problem: "Client needed a secure system to manage users, roles, and permissions.",
      approach: "Implemented JWT authentication, role-based authorization, and a responsive admin dashboard.",
      results: "Increased admin efficiency by 50% with streamlined user management."
    },
    liveLink: "https://user-management-demo.com",
    githubLink: "https://github.com/yourusername/user-management"
  }
]
