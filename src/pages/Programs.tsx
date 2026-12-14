import { Action, Intro, Steps, Invitation } from '../components/Kit';

export default function Programs() {
  return (
    <>
      <Intro
        label="Canadian colleges & universities"
        title="Programs and PGWP eligibility"
        text="A post-graduation work permit (PGWP) can allow you to work in Canada after you graduate. Two programs at the same school can have different eligibility rules."
        image="bridge"
        dark
      >
        <Action to="/apply?pathway=University%20Admissions">Request a shortlist</Action>
      </Intro>
      <Steps
        title="We check the program before you apply"
        label="Our selection process"
        rows={[
          [
            'Institution and campus',
            'We verify the school and campus on Canada’s designated learning institution list and check which programs qualify.',
          ],
          [
            'Program and intake',
            'We look at the credential, duration and delivery method, then check any applicable field of study rules against the program code and relevant dates.',
          ],
          [
            'Your own eligibility',
            'Graduates also need to meet individual requirements, which can include study status, language results and application timing. Rules can change while you study.',
          ],
        ]}
      />
      <section className="paper">
        <div className="wrap split space">
          <div>
            <div className="eyebrow">Fields to explore</div>
            <h2>What do you want to study?</h2>
          </div>
          <div>
            <p>
              We can explore healthcare, computing, engineering, skilled trades and supply chain programs. A
              subject alone doesn’t establish eligibility. Send us a program name and campus if you already have
              one in mind.
            </p>
            <p>
              Check the official{' '}
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html">
                school list
              </a>{' '}
              and{' '}
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html">
                IRCC eligibility requirements
              </a>
              .
            </p>
            <Action secondary to="/study-permit">
              Explore study permits
            </Action>
          </div>
        </div>
      </section>
      <Invitation to="/apply?pathway=University%20Admissions" />
    </>
  );
}
