export const metadata = { title: 'Page not found', description: 'This page is not here.' };

export default function NotFound() {
  return (
    <main id="main" className="page">
      <section className="page-head g-ingredient"><div className="wrap narrow">
        <p className="label">Page not found</p><h1>This page is not here.</h1>
        <p className="lede">The address may be wrong, or the page may have moved.</p>
        <div className="cta"><a className="btn" href="/#guides">Read the guides</a><a className="link" href="/">Home page</a></div>
      </div></section>
    </main>
  );
}
