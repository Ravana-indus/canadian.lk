import { Action, Intro, Partners, Steps, Invitation } from '../components/Kit';

export default function About() {
  return (
    <>
      <Intro
        label="About Canadian.lk"
        title="In Sri Lanka, with you."
        text="Based in Dehiwala, we work with Sri Lankan students and families on Canadian admissions, financing and visa applications. You can speak to us in English, Sinhala or Tamil."
        image="flight"
      >
        <Action to="/contact">Talk to our team</Action>
      </Intro>
      <Partners />
      <Steps
        title="What you can expect from us"
        label="Our approach"
        rows={[
          [
            'A conversation about cost',
            'We start with what your family can comfortably contribute. We’ll flag expenses that a tuition loan doesn’t cover.',
          ],
          [
            'A reason for every recommendation',
            'We’ll explain why a particular program fits your qualifications and how we checked its eligibility for work after graduation.',
          ],
          [
            'Clear responsibilities',
            'We coordinate your paperwork locally and explain where the school, lender and lawyer take over. We can’t promise the outcome of their decisions.',
          ],
        ]}
      />
      <Invitation />
    </>
  );
}
