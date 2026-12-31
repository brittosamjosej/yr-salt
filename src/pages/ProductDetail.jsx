import { Link, useParams } from 'react-router-dom';
import QuoteActions from '../components/QuoteActions';
import { getProduct, products } from '../data/products';
import NotFound from './NotFound';

const specLabels = { nacl: 'NaCl purity', ppm: 'PPM', mesh: 'Mesh size' };

const ProductDetail = () => {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <NotFound />;

  return (
    <div className="content-page">
      <article className="content-page__inner">
        <nav className="content-page__crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to="/products">Products</Link> / {product.name}
        </nav>
        <span className="content-page__eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <p>{product.desc}</p>
        <p>
          Supplied in bulk by <Link to="/salt-manufacturer-thoothukudi">Ramesh Salt, a salt manufacturer in Thoothukudi (Tuticorin)</Link>, Tamil Nadu, for buyers in India and for export.
        </p>
        <QuoteActions about={product.name} />

        <h2>{product.name} specifications</h2>
        <table className="content-page__table">
          <tbody>
            {Object.entries(product.specs).map(([key, value]) => (
              <tr key={key}><th scope="row">{specLabels[key] || key}</th><td>{value}</td></tr>
            ))}
          </tbody>
        </table>

        <h2>Applications</h2>
        <ul className="content-page__list">
          {product.applications.map((item) => <li key={item}>{item}</li>)}
        </ul>

        <h2>Other salt products</h2>
        <div className="content-page__grid">
          {products.filter((p) => p.slug !== product.slug).map((p) => (
            <Link key={p.slug} to={`/products/${p.slug}`} className="content-page__card">
              <h3>{p.name}</h3>
              <p>{p.category}</p>
            </Link>
          ))}
        </div>
      </article>
    </div>
  );
};

export default ProductDetail;
