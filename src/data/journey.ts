import { PROFILE } from './profile';

/** Experience & education timeline, newest first. */
export const TIMELINE = [
  {
    when: 'Present',
    title: 'Freelance developer & creator',
    org: PROFILE.brand,
  },
  {
    when: PROFILE.education.year,
    title: PROFILE.education.degree,
    org: PROFILE.education.institution,
  },
];

/** How a project runs, in order. */
export const PROCESS = ['Understand', 'Plan', 'Design', 'Build / Create', 'Test & deliver', 'Support'];
