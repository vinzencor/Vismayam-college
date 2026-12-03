// Central brand + contact details. Logo files live in src/assets; favicons in public/.
import logoWordmark from '../assets/logo-wordmark.png'
import logoMark from '../assets/logo-mark.png'

export const site = {
  name: 'Vismayam College',
  fullName: 'Vismayam College of Art and Media',
  shortName: 'Vismayam',
  url: 'https://vismayamcollege.com',
  description:
    'Practical, mentor-led online courses built for real careers. Learn with structure, build proof of skill and move forward with confidence.',
  logo: {
    wordmark: logoWordmark, // full logo — header on wider screens, footer
    mark: logoMark, // round icon — header on phones
  },
  tagline:
    'Practical online learning for ambitious people. Build job-ready skills with expert mentors and a community that keeps you moving.',
  phone: '+91 93872 37314',
  phoneHref: 'tel:+919387237314',
  whatsappHref: 'https://wa.me/919387237314',
  email: 'hello@vismayamcollege.com',
  hours: 'Mon–Sat, 9:00–18:00',
  hoursLong: '9:00 – 18:00 IST',
  socials: {
    instagram: 'https://www.instagram.com/vismayamcollegeofartandmedia/',
    linkedin: 'https://www.linkedin.com/company/vismayam-college-calicut',
    youtube: 'https://www.youtube.com/@vismayamcollege',
  },
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Student stories', to: '/#stories' },
]

export const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'All courses', to: '/courses' },
      { label: 'Career tracks', to: '/courses?track=career' },
      { label: 'Student stories', to: '/#stories' },
      { label: 'For teams', to: '/contact#enquiry-form' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Enquire now', to: '/contact#enquiry-form' },
      { label: 'FAQs', to: '/contact#enquiry-form' },
      { label: 'Contact us', to: '/contact#enquiry-form' },
      { label: 'Learning help', to: '/contact#enquiry-form' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Vismayam College', to: '/' },
      { label: 'Our mentors', to: '/courses' },
      { label: 'Careers', to: '/contact#enquiry-form' },
      { label: 'Privacy', to: '/contact#enquiry-form' },
    ],
  },
]
