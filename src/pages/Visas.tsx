import { Action, CommonQuestions, Intro, Steps, Invitation } from '../components/Kit';

export function Visitor() {
  const apply = '/apply?pathway=Visitor%20Visa';
  return (
    <>
      <Intro
        label="Visiting Canada from Sri Lanka"
        title="Canadian visitor visas"
        text="Tell us who you’re visiting and when. We’ll help you prepare the documents for your trip."
        image="visit"
        dark
      >
        <Action to={apply}>Request a visitor assessment</Action>
      </Intro>
      <Steps
        label="Planning your trip"
        title="What we’ll discuss with you"
        rows={[
          [
            'Purpose and dates',
            'Where you plan to stay, who you’ll visit and how long you expect to be away. An invitation or event confirmation may help explain your plans.',
          ],
          [
            'Your travel budget',
            'How you’ll pay for flights, accommodation and daily expenses, including any help from your host.',
          ],
          [
            'Your plans to return',
            'Which documents help explain your work, family commitments or other ties to Sri Lanka.',
          ],
        ]}
      />
      <section className="wrap reference">
        <p>
          See Canada’s official{' '}
          <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eligibility.html">
            visitor eligibility rules
          </a>{' '}
          and{' '}
          <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html">
            document guidance
          </a>
          .
        </p>
      </section>
      <CommonQuestions
        items={[
          [
            'Do I need to complete the student assessment?',
            'No. Choose Visitor visa and tell us about your trip. You won’t be asked for grades or language scores.',
          ],
          [
            'Can I discuss a previous refusal?',
            'Yes. Mention it in your assessment so our team can discuss the appropriate next step with you. Please wait for instructions before sharing personal documents.',
          ],
        ]}
      />
      <Invitation to={apply} />
    </>
  );
}

export function Permit() {
  const apply = '/apply?pathway=Visa%20%26%20Immigration';
  return (
    <>
      <Intro
        label="Legal support through BorderPass"
        title="Canadian study permits"
        text="A licensed Canadian immigration lawyer reviews your study permit file and submits it through BorderPass. Our team in Sri Lanka helps you get the paperwork ready."
        image="review"
        dark
      >
        <Action to={apply}>Start my assessment</Action>
      </Intro>
      <Steps
        label="From admission to submission"
        title="Who does what?"
        rows={[
          [
            'You and our local team',
            'We help organise your letter of acceptance, identity documents, funding evidence and study plan, and check whether an attestation letter is needed.',
          ],
          [
            'Your immigration lawyer',
            'Through BorderPass, the lawyer reviews your application, identifies any gaps and submits your completed file with your authorisation.',
          ],
          [
            'Canadian immigration authorities',
            'IRCC assesses your application. Follow any requests for biometrics or further information. Only Canadian authorities can approve a permit.',
          ],
        ]}
      />
      <section className="wrap reference">
        <p>
          Review the official{' '}
          <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html">
            study permit document list
          </a>{' '}
          and learn how to{' '}
          <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/choose/authorized.html">
            verify your representative
          </a>
          .
        </p>
      </section>
      <Invitation to={apply} />
    </>
  );
}
