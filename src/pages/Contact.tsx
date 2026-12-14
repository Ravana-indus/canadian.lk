import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Details, Notice } from '../components/ProfileFields';
import { Action, Meta } from '../components/Kit';
import { initialProfile, submitLead } from '../lib/leads';

export default function Contact() {
  const [data, set] = useState({ ...initialProfile, custom_pathway: 'General enquiry' });
  const [id] = useState(() => crypto.randomUUID());
  const [state, status] = useState('idle');
  return (
    <div className="paper">
      <Meta
        title="Contact Canadian.lk in Sri Lanka"
        text="Speak to our Dehiwala team in English, Sinhala or Tamil about admissions, student loans and Canadian visas."
      />
      <div className="wrap split space align-top">
        <div className="contact">
          <div className="eyebrow">Contact us</div>
          <h1>Talk to our team</h1>
          <p>
            Ask about a program, a loan or a Canadian visa. We can speak with you in English, Sinhala or Tamil.
          </p>
          <a href="tel:+94117310103">
            <Phone />
            +94 11 731 0103
          </a>
          <a href="mailto:info@canadian.lk">
            <Mail />
            info@canadian.lk
          </a>
          <div>
            <MapPin />
            Dehiwala, Colombo, Sri Lanka
            <br />
            By appointment only
          </div>
        </div>
        {state === 'sent' ? (
          <section role="status" className="form-card">
            <h2>Message received</h2>
            <p>Our team will be in touch using the details you provided.</p>
            <Action secondary to="/">
              Back to home
            </Action>
          </section>
        ) : (
          <form
            className="form-card"
            onSubmit={async (e) => {
              e.preventDefault();
              if (state === 'busy') return;
              status('busy');
              try {
                await submitLead(data, 'contact', id);
                status('sent');
              } catch {
                status('error');
              }
            }}
          >
            <h2>Send an enquiry</h2>
            <fieldset disabled={state === 'busy'}>
              <Details data={data} change={(e) => set({ ...data, [e.target.name]: e.target.value })} />
              <label>
                Topic
                <select
                  value={data.custom_pathway}
                  onChange={(e) => set({ ...data, custom_pathway: e.target.value })}
                >
                  {[
                    'General enquiry',
                    'University Admissions',
                    'Student Loans',
                    'Study permit',
                    'Visitor Visa',
                    'Other immigration services',
                  ].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label>
                Message
                <textarea
                  required
                  rows={4}
                  maxLength={4000}
                  value={data.notes}
                  onChange={(e) => set({ ...data, notes: e.target.value })}
                />
              </label>
              <Notice error={state === 'error' ? 'We couldn’t confirm delivery.' : ''} />
              <button className="btn">
                {state === 'busy' ? 'Sending…' : 'Send message'} <ArrowRight size={18} />
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </div>
  );
}
