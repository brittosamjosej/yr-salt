import { Link } from 'react-router-dom';
import QuoteActions from '../components/QuoteActions';
import { company, fullAddress } from '../data/company';
import { thoothukudiFaqs } from '../data/faqs';
import { products } from '../data/products';

const Thoothukudi = () => (
  <div className="content-page">
    <article className="content-page__inner">
      <nav className="content-page__crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / Salt Manufacturer in Thoothukudi
      </nav>
      <span className="content-page__eyebrow">Thoothukudi, Tamil Nadu</span>
      <h1>Salt Manufacturer in Thoothukudi (Tuticorin)</h1>
      <p>
        <strong>Ramesh Salt is a salt manufacturer and exporter in Mullakadu, Thoothukudi, Tamil Nadu.</strong> We
        supply edible, industrial, pickling and aquaculture salt in bulk to food processors, textile and chemical
        units, feed makers, hatcheries and export buyers.
      </p>
      <QuoteActions />

      <h2>Salt we supply from Thoothukudi</h2>
      <div className="content-page__grid">
        {products.map((p) => (
          <Link key={p.slug} to={`/products/${p.slug}`} className="content-page__card">
            <h3>{p.name}</h3>
            <p>{p.applications.slice(0, 3).join(', ')}</p>
          </Link>
        ))}
      </div>

      <h2>Why buyers source salt from Thoothukudi</h2>
      <p>
        Thoothukudi is one of India&apos;s main salt-producing districts. Its hot, dry coast suits solar evaporation:
        seawater is held in shallow pans, and sun and wind concentrate it until salt crystallises. The district also
        has its own seaport, V.O. Chidambaranar Port, so salt can go from factory to container without long road
        transport.
      </p>

      <h2>Packing and delivery</h2>
      <ul className="content-page__list">
        <li>25 kg bags, 50 kg bags and jumbo bags</li>
        <li>Bulk supply within India</li>
        <li>Container exports through Tuticorin port. See <Link to="/global-reach">export details</Link></li>
      </ul>

      <h2>Common questions</h2>
      {thoothukudiFaqs.map(({ q, a }) => (
        <section key={q} className="content-page__faq">
          <h3>{q}</h3>
          <p>{a}</p>
        </section>
      ))}

      <h2>Visit or contact us</h2>
      <address style={{ fontStyle: 'normal' }}>
        <p>
          <strong>{company.name}</strong><br />
          {fullAddress}<br />
          Phone and WhatsApp: <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a><br />
          Email: <a href={`mailto:${company.email}`}>{company.email}</a><br />
          <a href={company.mapUrl} target="_blank" rel="noreferrer">View on Google Maps</a>
        </p>
      </address>
    </article>
  </div>
);

export default Thoothukudi;
