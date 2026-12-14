import { Intro, Action } from '../components/Kit';

export function Privacy() {
  return (
    <>
      <Intro
        label="Canadian.lk"
        title="Website privacy"
        text="This page explains what happens when you browse Canadian.lk, send an enquiry or request an assessment."
      />
      <article className="wrap prose space">
        <h2>Information you share</h2>
        <p>
          We use your contact details, preferred language, message and any relevant education, funding or travel
          information to review your request and contact you by phone, WhatsApp, SMS or email. If you choose to
          upload documents, we store them using Supabase and share their links with our application systems.
        </p>
        <h2>Who processes your information</h2>
        <p>
          Our team uses Frappe and MigrationPortal to manage requests. We use service providers for hosting,
          storage and communications. When you ask us to proceed with a service, relevant information may also
          be shared with schools, Passage or BorderPass. Processing may take place outside Sri Lanka.
        </p>
        <h2>Optional tracking</h2>
        <p>
          We save your cookie choices in this browser. With analytics enabled, PostHog records page visits and
          interactions such as starting or completing an assessment. We disable session recording and automatic
          form capture.
        </p>
        <p>
          With advertising enabled, Google Tag Manager, Meta and TikTok help measure campaigns, including page
          visits, clicks and conversions. Campaign identifiers may accompany your enquiry. TikTok conversion
          matching can include your email and phone number after an assessment. We don’t send documents to these
          advertising services.
        </p>
        <p>
          Use Cookie settings in the footer to change your choices. You can still use the forms if you reject
          optional tracking.
        </p>
        <h2>Questions and requests</h2>
        <p>
          Contact <a href="mailto:info@canadian.lk">info@canadian.lk</a> to ask about your information, request
          a correction or ask us to delete it. Please avoid sending sensitive documents by email.
        </p>
      </article>
    </>
  );
}

export function Terms() {
  return (
    <>
      <Intro
        label="Canadian.lk"
        title="Website terms"
        text="Canadian.lk provides general information, initial assessments and coordination with education, financing and immigration partners."
      />
      <article className="wrap prose space">
        <h2>Using this website</h2>
        <p>
          A free assessment is an enquiry. It does not submit a formal application to a school, lender or
          government or engage a lawyer. Share accurate information and only provide documents you have
          permission to share.
        </p>
        <h2>Estimates and fees</h2>
        <p>
          Tuition estimates and example exchange rates are illustrative. Check your school’s fees, any
          professional fees and your lender’s written terms, including interest, payment dates and refund
          conditions, before committing.
        </p>
        <h2>Decisions and advice</h2>
        <p>
          Schools decide admission, lenders decide financing and Canadian authorities decide visa and permit
          applications. Program eligibility can change. Verify current requirements with IRCC and seek
          individual advice from a licensed representative when needed.
        </p>
        <Action secondary to="/contact">
          Contact Canadian.lk
        </Action>
      </article>
    </>
  );
}
