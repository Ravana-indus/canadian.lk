import { Link } from 'react-router-dom';
import type { Profile } from '../lib/leads';
import type { ChangeEvent } from 'react';

export type Fields = {
  data: Profile;
  change: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
};

export function Details({ data, change }: Fields) {
  return (
    <div className="fields">
      <label>
        First name
        <input
          required
          autoComplete="given-name"
          name="first_name"
          maxLength={100}
          pattern=".*\S.*"
          value={data.first_name}
          onChange={change}
        />
      </label>
      <label>
        Last name
        <input
          required
          autoComplete="family-name"
          name="last_name"
          maxLength={100}
          pattern=".*\S.*"
          value={data.last_name}
          onChange={change}
        />
      </label>
      <label className="full">
        Email address
        <input
          required
          autoComplete="email"
          type="email"
          name="email"
          maxLength={254}
          value={data.email}
          onChange={change}
        />
      </label>
      <label>
        Phone or WhatsApp
        <input
          required
          autoComplete="tel"
          type="tel"
          name="mobile_no"
          maxLength={32}
          pattern="[+]?(?:[ ]*[0-9]){7,15}[ ]*"
          placeholder="+94 7X XXX XXXX"
          title="Enter your number using digits and spaces, with an optional leading +"
          value={data.mobile_no}
          onChange={change}
        />
      </label>
      <label>
        Preferred language
        <select
          required
          name="custom_preferred_language_of_communication"
          value={data.custom_preferred_language_of_communication}
          onChange={change}
        >
          <option disabled value="">
            Select language
          </option>
          <option>English</option>
          <option>Sinhala</option>
          <option>Tamil</option>
        </select>
      </label>
    </div>
  );
}

export function Notice({ error }: { error: string }) {
  return (
    <>
      <p className="question">
        By sending this form, you agree that Canadian.lk may contact you about your request as described in our{' '}
        <Link to="/privacy" target="_blank">
          privacy notice
        </Link>
        .
      </p>
      {error && (
        <p role="alert">
          {error} Please try again or call <a href="tel:+94117310103">+94 11 731 0103</a>.
        </p>
      )}
    </>
  );
}
