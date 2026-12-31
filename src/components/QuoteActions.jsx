import { Link } from 'react-router-dom';
import { company } from '../data/company';

const QuoteActions = ({ about = 'your salt products' }) => {
  const message = encodeURIComponent(`Hi Ramesh Salt, I would like to enquire about ${about}.`);
  return (
    <div className="content-page__actions">
      <Link to="/contact" className="content-page__button content-page__button--primary">Request a quote</Link>
      <a href={`https://wa.me/${company.whatsapp}?text=${message}`} target="_blank" rel="noreferrer" className="content-page__button">WhatsApp</a>
      <a href={`tel:${company.phone}`} className="content-page__button">Call {company.phoneDisplay}</a>
    </div>
  );
};

export default QuoteActions;
