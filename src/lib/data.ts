import type { Profile, Connection, Badge, Post, Story } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Zap, Users, Coffee, Handshake, CalendarDays } from 'lucide-react';

const getImageUrl = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';
const getImageHint = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageHint || '';

export const userProfile: Profile = {
  name: 'Alex Doe',
  avatarUrl: getImageUrl('user_profile'),
  avatarHint: getImageHint('user_profile'),
  bio: 'Lifelong learner, tech enthusiast, and aspiring full-stack developer. Passionate about building products that make a difference. Let\'s connect and create something amazing together.',
  professional: {
    title: 'Software Engineer',
    company: 'Innovate Inc.',
    socialLinks: [
      { platform: 'linkedin', url: 'https://linkedin.com/in/alexdoe' },
      { platform: 'github', url: 'https://github.com/alexdoe' },
      { platform: 'website', url: 'https://alexdoe.com' },
    ],
  },
  personal: {
    interests: ['Hiking', 'Photography', 'Cooking'],
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com/alexdoeworld' },
    ],
  },
};

export const connections: Connection[] = [
  {
    id: '1',
    name: 'Jane Smith',
    title: 'Product Manager',
    company: 'Tech Solutions',
    avatarUrl: getImageUrl('conn_1'),
    avatarHint: getImageHint('conn_1'),
    dateMet: '2024-05-10',
    notes: 'Met at the annual tech conference. Discussed potential collaboration on a new project management tool. Follow up regarding API integration.',
    tags: ['Tech Conference', 'Collaboration', 'Product'],
    socialLinks: [{ platform: 'linkedin', url: 'https://linkedin.com' }],
    bio: 'Driving product innovation at Tech Solutions. Passionate about user-centric design and agile methodologies.'
  },
  {
    id: '2',
    name: 'Carlos Gomez',
    title: 'UX/UI Designer',
    company: 'Creative Designs',
    avatarUrl: getImageUrl('conn_2'),
    avatarHint: getImageHint('conn_2'),
    dateMet: '2024-04-22',
    notes: 'Coffee chat about design trends. Shared some interesting resources on neumorphism.',
    tags: ['Design', 'Networking', 'UX'],
    socialLinks: [{ platform: 'website', url: 'https://creative.design' }],
    bio: 'Crafting beautiful and intuitive digital experiences. Believer in the power of simplicity.'
  },
  {
    id: '3',
    name: 'Aisha Khan',
    title: 'Marketing Director',
    company: 'Growth Co.',
    avatarUrl: getImageUrl('conn_3'),
    avatarHint: getImageHint('conn_3'),
    dateMet: '2024-03-15',
    tags: ['Marketing', 'Startup'],
    socialLinks: [{ platform: 'twitter', url: 'https://twitter.com' }],
    bio: 'Building brands and driving growth for exciting startups. Always on the lookout for the next big thing.'
  },
  {
    id: '4',
    name: 'Ben Carter',
    title: 'Student',
    company: 'State University',
    avatarUrl: getImageUrl('conn_4'),
    avatarHint: getImageHint('conn_4'),
    dateMet: '2024-02-28',
    notes: 'Met at a university career fair. Very bright and asked insightful questions about software engineering careers.',
    tags: ['Student', 'Mentorship'],
    socialLinks: [{ platform: 'github', url: 'https://github.com' }],
    bio: 'Computer Science student at State University. Fascinated by machine learning and AI.'
  },
  {
    id: '5',
    name: 'Samantha Lee',
    title: 'Founder & CEO',
    company: 'Eco Innovations',
    avatarUrl: getImageUrl('conn_5'),
    avatarHint: getImageHint('conn_5'),
    dateMet: '2024-01-20',
    notes: 'Pitched my startup idea to her at the Green Tech summit. She provided valuable feedback on the business model.',
    tags: ['Founder', 'Green Tech', 'Networking'],
    socialLinks: [{ platform: 'linkedin', url: 'https://linkedin.com' }],
    bio: 'Building a sustainable future with Eco Innovations. On a mission to solve climate change through technology.'
  },
    {
    id: '6',
    name: 'Maria Rodriguez',
    title: 'Data Scientist',
    company: 'Data Insights',
    avatarUrl: getImageUrl('conn_6'),
    avatarHint: getImageHint('conn_6'),
    dateMet: '2023-12-05',
    tags: ['Data Science', 'AI'],
    socialLinks: [{ platform: 'linkedin', url: 'https://linkedin.com' }],
    bio: 'Turning data into actionable insights. Expert in Python, R, and machine learning models.'
  },
];

export const badges: Badge[] = [
  { id: '1', name: 'First Connection', description: 'You made your first connection!', icon: Handshake, earned: true },
  { id: '2', name: 'Quick Connector', description: 'Make 3 connections in an hour.', icon: Zap, earned: true },
  { id: '3', name: 'Networker', description: 'Connect with 10 people.', icon: Users, earned: true },
  { id: '4', name: 'Coffee Champion', description: 'Met a connection for coffee.', icon: Coffee, earned: false },
  { id: '5', name: 'Event Pro', description: 'Connect with 5 people at an event.', icon: CalendarDays, earned: true },
  { id: '6', name: 'Super Connector', description: 'Connect with 50 people.', icon: Award, earned: false },
];

export const posts: Post[] = [
    {
        id: 'post1',
        author: connections[0],
        imageUrl: getImageUrl('post_1'),
        imageHint: getImageHint('post_1'),
        caption: 'Excited to share that we just launched the new version of Tech Solutions! So proud of the team.',
        likes: 128,
        comments: [
            { author: 'Carlos Gomez', comment: 'Looks amazing, Jane!' },
            { author: 'Alex Doe', comment: 'Congrats on the launch!' }
        ],
        timestamp: '2024-07-21T10:00:00Z'
    },
    {
        id: 'post2',
        author: connections[1],
        imageUrl: getImageUrl('post_2'),
        imageHint: getImageHint('post_2'),
        caption: 'Finding some inspiration for my next project. The architecture here is stunning.',
        likes: 74,
        comments: [
            { author: 'Jane Smith', comment: 'Wow, where is this?' }
        ],
        timestamp: '2024-07-20T15:30:00Z'
    },
    {
        id: 'post3',
        author: connections[4],
        imageUrl: getImageUrl('post_3'),
        imageHint: getImageHint('post_3'),
        caption: 'Great day at the Green Tech summit! So many inspiring conversations about sustainability and innovation.',
        likes: 231,
        comments: [
            { author: 'Alex Doe', comment: 'It was great connecting with you!' },
            { author: 'Aisha Khan', comment: 'Love the work you\'re doing.' }
        ],
        timestamp: '2024-07-19T18:45:00Z'
    }
];

export const stories: Story[] = [
  { id: 'story1', author: connections[2], imageUrl: getImageUrl('story_1'), imageHint: getImageHint('story_1'), timestamp: '2024-07-21T09:00:00Z' },
  { id: 'story2', author: connections[3], imageUrl: getImageUrl('story_2'), imageHint: getImageHint('story_2'), timestamp: '2024-07-21T08:30:00Z' },
  { id: 'story3', author: connections[5], imageUrl: getImageUrl('story_3'), imageHint: getImageHint('story_3'), timestamp: '2024-07-21T08:00:00Z' },
  { id: 'story4', author: connections[0], imageUrl: getImageUrl('story_4'), imageHint: getImageHint('story_4'), timestamp: '2024-07-20T22:00:00Z' },
  { id: 'story5', author: connections[1], imageUrl: getImageUrl('story_5'), imageHint: getImageHint('story_5'), timestamp: '2024-07-20T21:00:00Z' },
  { id: 'story6', author: connections[4], imageUrl: getImageUrl('story_6'), imageHint: getImageHint('story_6'), timestamp: '2024-07-20T20:00:00Z' },
];
