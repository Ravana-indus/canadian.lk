import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Intro, Invitation, Partners } from '../components/Kit';

export function ServiceList() {
  return (
    <div className="wrap services">
      {[
        ['Study in Canada', 'Choose a program, compare costs and apply for admission.', '/study-in-canada'],
        [
          'Student loans',
          'Estimate your tuition contribution and explore financing through Passage.',
          '/student-loans',
        ],
        [
          'Study permits',
          'Prepare your file for review and submission by a Canadian immigration lawyer.',
          '/study-permit',
        ],
        ['Visitor visas', 'Plan a holiday or a trip to see friends and family in Canada.', '/visitor-visa'],
        ['Other immigration questions', 'Ask us about your circumstances and whether we can help.', '/contact'],
      ].map(([title, desc, to]) => (
        <Link to={to} key={title}>
          <h2>{title}</h2>
          <p>{desc}</p>
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  );
}

export default function Services() {
  return (
    <>
      <Intro
        image="law"
        label="Our services"
        title="Your plans for Canada"
        text="From a family visit to a postgraduate degree, find the support you need in Sri Lanka."
      />
      <ServiceList />
      <Partners />
      <Invitation />
    </>
  );
}
