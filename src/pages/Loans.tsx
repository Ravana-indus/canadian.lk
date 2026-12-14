import { Action, CommonQuestions, Intro, Steps, Invitation } from '../components/Kit';
import LoanCalculator from '../components/LoanCalculator';

export default function Loans() {
  return (
    <>
      <Intro
        image="house"
        label="Financing through Passage"
        title="Student loans for Canada"
        text="Eligible Sri Lankan students may finance up to 75% of Canadian tuition without mortgaging the family home. The amount depends on the school, program and Passage’s assessment."
      >
        <Action to="#calculator">Estimate my loan</Action>
      </Intro>
      <LoanCalculator />
      <Steps
        title="What to check before you sign"
        label="Understanding your offer"
        rows={[
          [
            'Your contribution',
            'Ask how much you must pay upfront, what is refundable and when any deposit is due. An offer may be lower than the maximum shown here.',
          ],
          [
            'Payment to the school',
            'Compare the lender’s tuition payment schedule with your school’s deadlines. Allow for any fees you must pay before the loan is released.',
          ],
          [
            'Repayment',
            'Check the interest rate, currency, first payment date and total cost over the full term. Ask for the cancellation terms in writing in case your plans change.',
          ],
        ]}
      />
      <CommonQuestions
        items={[
          [
            'Can I use the loan as my only proof of funds?',
            'A tuition loan may leave a gap. You still need to show how you will fund the rest of tuition, living costs and travel.',
          ],
          [
            'Is my school eligible?',
            'Passage supports specific institutions and programs. Tell us the school, course and intake so we can check before you commit to a deposit.',
          ],
          [
            'What if my study permit is refused?',
            'Check the school’s refund deadlines and your loan’s cancellation terms before paying. Refunds and any deductions depend on the agreements you sign.',
          ],
        ]}
      />
      <Invitation to="/apply?pathway=Student%20Loans" />
    </>
  );
}
