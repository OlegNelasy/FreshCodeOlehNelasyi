import { Component } from 'react';
import AgencyCard from './AgencyCard/AgencyCard';
import styles from './NamingAgency.module.sass';

const CARDS_DATA = [
  {
    id: 1,
    title: 'Consultant Led',
    text: 'Work one-on-one with a Atom branding consultant.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M11 17l2 2a1 1 0 1 0 3-3' />
        <path d='M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4' />
        <path d='M21 3l1 11h-2' />
        <path d='M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3' />
        <path d='M3 4h8' />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Crowd Powered',
    text: 'Work with our top rated Creatives and receive a huge breadth of ideas.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <circle cx='12' cy='7' r='3' />
        <path d='M7 20v-2a5 5 0 0 1 10 0v2' />
        <circle cx='5.5' cy='9.5' r='2' />
        <path d='M2 20v-1.5a3.5 3.5 0 0 1 3.5-3.5h1' />
        <circle cx='18.5' cy='9.5' r='2' />
        <path d='M22 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-1' />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Trademark Reports',
    text: 'Comprehensive trademark screening on your shortlisted names.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <circle cx='12' cy='12' r='9' />
        <path d='M12 3v9l-6.36 6.36' />
        <path d='M12 12l8.15-3.8' />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Audience Testing',
    text: 'Get rapid feedback from real people on your shortlist of business names.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M3 11l18-5v12L3 14v-3z' />
        <path d='M11.6 16.8a3 3 0 1 1-5.8-1.6' />
      </svg>
    ),
  },
];

export default class NamingAgency extends Component {
  render () {
    return (
      <section className={styles.agencySection}>
        <div className={styles.wrapper}>
          <h2 className={styles.title}>Like A Naming Agency, But Better</h2>
          <p className={styles.subtitle}>
            With Atom&apos;s managed contests, leverage our team&apos;s naming
            expertise and our pool of 300K+ naming experts. Our hybrid-solution
            partners you with a trained Atom branding consultant who will guide
            your crowdsourcing process step-by-step to get the best results
            possible.
          </p>

          <div className={styles.cardsGrid}>
            {CARDS_DATA.map(({ id, icon, title, text }) => (
              <AgencyCard key={id} icon={icon} title={title} text={text} />
            ))}
          </div>

          <a href='#top' className={styles.learnMoreBtn}>
            Learn More
          </a>
        </div>
      </section>
    );
  }
}