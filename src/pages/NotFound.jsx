import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="content-page">
    <div className="content-page__inner">
      <h1>Page not found</h1>
      <p>This page does not exist or has moved.</p>
      <div className="content-page__actions">
        <Link to="/products" className="content-page__button content-page__button--primary">See salt products</Link>
        <Link to="/contact" className="content-page__button">Contact us</Link>
      </div>
    </div>
  </div>
);

export default NotFound;
