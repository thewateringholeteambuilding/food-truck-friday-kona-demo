import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 | Food Truck Friday Kona</title>
        <meta name="description" content="Page not found." />
      </Helmet>

      <main className="pt-16 bg-bone min-h-screen flex items-center justify-center">
        <div className="max-w-xl mx-auto px-4 text-center py-20">
          <div className="inline-block bg-yellow border-[3px] border-ink px-6 py-3 mb-8">
            <span className="font-heading font-bold text-6xl sm:text-8xl uppercase">
              404
            </span>
          </div>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl uppercase mb-4">
            WRONG LOT.
          </h1>
          <p className="text-muted text-lg mb-8">
            This page does not exist. The trucks are parked on the home page.
          </p>
          <Link to="/" className="btn-brutal btn-primary no-underline">
            Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}
