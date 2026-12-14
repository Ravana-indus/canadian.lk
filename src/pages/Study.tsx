import { Action, CommonQuestions, Intro, Steps, Invitation } from '../components/Kit';
import LoanCalculator from '../components/LoanCalculator';

export default function Study() {
  return (
    <>
      <Intro
        label="Admissions from Sri Lanka"
        title="Study in Canada"
        text="We shortlist PGWP-eligible programs that fit your qualifications, plans and budget."
        image="cap"
      >
        <Action to="/apply?pathway=University%20Admissions">Find my program</Action>
      </Intro>
      <Steps
        title="What to compare before you pay a deposit"
        label="Your shortlist"
        rows={[
          [
            'Admission requirements',
            'We check whether the school accepts your qualifications, grades and English test results for the intake you have in mind.',
          ],
          [
            'Work after graduation',
            'We only apply to programs that meet current post-graduation work permit (PGWP) program requirements. We also explain which personal requirements you’ll need to meet.',
          ],
          [
            'The full cost',
            'We compare tuition across the full program, school deposits, travel and living costs. If you want a loan, we check whether Passage supports your school.',
          ],
        ]}
      />
      <LoanCalculator />
      <CommonQuestions
        items={[
          [
            'Can I apply before my final results are available?',
            'Yes, you can start our assessment with pending results. Your options will depend on each school’s admission rules and document deadlines.',
          ],
          [
            'Do you help with the study permit?',
            'Yes. After admission, we help organise your supporting documents for a licensed Canadian immigration lawyer to review and submit through BorderPass.',
          ],
        ]}
      />
      <Invitation />
    </>
  );
}
