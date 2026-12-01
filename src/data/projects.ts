/**
 * Edit projects here. To change a screenshot, drop a file in public/images/projects/
 * and update `image`. Leave liveUrl / repoUrl empty ('') to hide the button.
 */
export interface Project {
  id: string; title: string; category: string; description: string
  tech: string[]; features: string[]
  image: string; liveUrl: string; repoUrl: string
}

export const projects: Project[] = [
  {
    id: 'kerala-literature-festival', title: 'Kerala Literature Festival', category: 'Event Website',
    description: 'A public-facing website for the Kerala Literature Festival, showcasing events, guests, schedules, and festival information.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
    features: ['Responsive frontend', 'Event and speaker presentation', 'Modern user interface', 'Performance-focused implementation'],
    image: '/images/projects/kerala-literature-festival.jpg',
    liveUrl: 'https://keralaliteraturefestival.com/', repoUrl: ''
  },
  {
    id: 'ilfk', title: 'ILFK International Literature Festival', category: 'Event Management Website',
    description: 'An official event website developed for Kerala Sahitya Akademi, featuring festival information, session highlights, speaker details, and an administration panel.',
    tech: ['React.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    features: ['Event information', 'Session highlights', 'Speaker details', 'Administrative functionality', 'Responsive design'],
    image: '/images/projects/ilfk.jpg',
    liveUrl: 'https://ilfk.keralasahityaakademi.org/', repoUrl: ''
  },
  {
    id: 'geebee-crm', title: 'Geebee Education CRM', category: 'CRM / Business Application',
    description: 'A comprehensive CRM platform designed to manage student applications, agent communications, and education-related business processes.',
    tech: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MySQL'],
    features: ['Student application management', 'Agent communication', 'Role-based access control', 'Centralized data management', 'Administrative workflows'],
    image: '/images/projects/geebee-crm.jpg', liveUrl: '', repoUrl: ''
  },
  {
    id: 'mg-holidays', title: 'M and G Holidays App', category: 'Travel Management Application',
    description: 'A travel agency application designed to manage bookings, tour packages, itineraries, and customer relationships.',
    tech: ['React.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    features: ['Booking management', 'Tour package management', 'Travel itineraries', 'Customer relationship functionality', 'Payment integration'],
    image: '/images/projects/mg-holidays.jpg', liveUrl: '', repoUrl: ''
  }
]
