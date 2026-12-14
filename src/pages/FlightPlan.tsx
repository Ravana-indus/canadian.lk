import { Intro, Steps, Invitation } from '../components/Kit';

export default function FlightPlan() {
  return (
    <>
      <Intro
        image="passport"
        dark
        label="From Sri Lanka to Canada"
        title="How to apply"
        text="Start with a free assessment. If you already have an offer letter or a financing plan, tell us so we can pick up from there."
      />
      <Steps
        title="From your first call to your study permit"
        rows={[
          [
            'Tell us about your plans',
            'Share your qualifications, intended intake, budget and goals. You can start without uploading anything.',
          ],
          [
            'Compare programs',
            'We shortlist programs that meet current PGWP program requirements and review admissions criteria, tuition and financing options.',
          ],
          [
            'Apply to your chosen school',
            'We help prepare your admission documents and review your offer with you, including payment deadlines and refund conditions.',
          ],
          [
            'Confirm funding',
            'If you need a loan, we help you apply through Passage. Review the interest, deposit, payment schedule and remaining costs before accepting.',
          ],
          [
            'Prepare your study permit application',
            'We coordinate with BorderPass for legal review and submission. Canadian immigration authorities decide your application.',
          ],
        ]}
      />
      <Invitation />
    </>
  );
}
