import './thank-you.css';

export const metadata = {
  title: 'Thank You for Registering | Miracle IT Career Academy Bhopal',
  description: 'Thank you for booking your counselling session at Miracle IT Career Academy, M.P. Nagar, Bhopal. Our team will contact you shortly.',
  robots: {
    index: false,
    follow: true
  }
};

export default function ThankYouLayout({ children }) {
  return (
    <div className="thankyou-page-shell">
      <div className="bg-accent" aria-hidden="true"></div>
      {children}
    </div>
  );
}
