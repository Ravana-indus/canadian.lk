import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Programs from './pages/Programs';
import FlightPlan from './pages/FlightPlan';
import Study from './pages/Study';
import Loans from './pages/Loans';
import { Visitor, Permit } from './pages/Visas';
import { Privacy, Terms } from './pages/Legal';
import { Action, Intro } from './components/Kit';

const Apply = lazy(() => import('./pages/Apply'));
const Contact = lazy(() => import('./pages/Contact'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="programs" element={<Programs />} />
          <Route path="flight-plan" element={<FlightPlan />} />
          <Route path="study-in-canada" element={<Study />} />
          <Route path="student-loans" element={<Loans />} />
          <Route path="study-permit" element={<Permit />} />
          <Route path="visitor-visa" element={<Visitor />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route
            path="contact"
            element={
              <Suspense
                fallback={
                  <p role="status" className="wrap space">
                    Loading contact form…
                  </p>
                }
              >
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="apply"
            element={
              <Suspense
                fallback={
                  <p role="status" className="wrap space">
                    Loading assessment…
                  </p>
                }
              >
                <Apply />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Intro
                label="404"
                title="Page not found"
                text="Use the menu to explore our services or return to the homepage."
              >
                <Action to="/">Return home</Action>
              </Intro>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
