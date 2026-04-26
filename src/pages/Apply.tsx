import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Send } from "lucide-react";

export default function Apply() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const honeypot = form.querySelector<HTMLInputElement>(
      'input[name="company_website"]'
    );
    if (honeypot && honeypot.value) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Helmet>
        <title>Apply to Vend | Food Truck Friday Kona</title>
        <meta
          name="description"
          content="Apply to join the Food Truck Friday Kona vendor lineup. We accept food trucks, carts, and pop-ups with a valid Hawaii food license."
        />
      </Helmet>

      <main className="pt-16">
        {/* ─── HERO ─── */}
        <section className="bg-ocean text-bone py-16 sm:py-20 border-b-[3px] border-ink">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="kicker bg-ink text-yellow border-ink">Vendors</span>
            <h1 className="font-heading font-bold text-hero uppercase leading-tight mt-4">
              JOIN THE LINEUP.
            </h1>
            <p className="text-bone/80 text-lg sm:text-xl max-w-xl mt-4 leading-reading">
              Got a food truck, cart, or pop-up? We take vendor applications
              year-round. Fill out the form and we will be in touch.
            </p>
          </div>
        </section>

        {/* ─── REQUIREMENTS ─── */}
        <section className="bg-yellow border-b-[3px] border-ink py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold uppercase text-lg mb-4">
              REQUIREMENTS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <span className="font-heading font-bold text-pop text-lg">01</span>
                <span>Valid Hawaii Department of Health food establishment permit</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-heading font-bold text-pop text-lg">02</span>
                <span>General liability insurance (minimum $1M per occurrence)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-heading font-bold text-pop text-lg">03</span>
                <span>Self-contained unit (own power, water, waste handling)</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── APPLICATION FORM ─── */}
        <section className="bg-bone py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {submitted ? (
              <div className="card-brutal p-8 bg-yellow">
                <h2 className="font-heading font-bold text-2xl uppercase mb-4">
                  APPLICATION RECEIVED.
                </h2>
                <p className="text-lg leading-reading">
                  We review applications weekly. Expect to hear from us within
                  5 business days. If approved, we will schedule a Friday
                  trial run.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="card-brutal p-6 sm:p-8 space-y-6"
              >
                <h2 className="font-heading font-bold text-h2 uppercase mb-2">
                  VENDOR APPLICATION
                </h2>

                {/* Honeypot */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="company_website_apply">
                    Do not fill this out
                    <input
                      type="text"
                      id="company_website_apply"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="owner_name"
                      className="font-heading font-bold text-sm uppercase block mb-2"
                    >
                      Owner Name
                    </label>
                    <input
                      type="text"
                      id="owner_name"
                      name="owner_name"
                      required
                      className="input-brutal w-full"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="truck_name"
                      className="font-heading font-bold text-sm uppercase block mb-2"
                    >
                      Truck / Business Name
                    </label>
                    <input
                      type="text"
                      id="truck_name"
                      name="truck_name"
                      required
                      className="input-brutal w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="apply_email"
                      className="font-heading font-bold text-sm uppercase block mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="apply_email"
                      name="email"
                      required
                      className="input-brutal w-full"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="font-heading font-bold text-sm uppercase block mb-2"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="input-brutal w-full"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cuisine_type"
                    className="font-heading font-bold text-sm uppercase block mb-2"
                  >
                    Cuisine Type
                  </label>
                  <input
                    type="text"
                    id="cuisine_type"
                    name="cuisine_type"
                    placeholder="BBQ, Thai, Dessert, Drinks, etc."
                    required
                    className="input-brutal w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="experience"
                    className="font-heading font-bold text-sm uppercase block mb-2"
                  >
                    Tell Us About Your Operation
                  </label>
                  <textarea
                    id="experience"
                    name="experience"
                    rows={4}
                    placeholder="How long have you been operating? Any events you've done? Your setup (truck, trailer, cart)?"
                    required
                    className="input-brutal w-full resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="health_permit"
                      name="health_permit"
                      required
                      className="mt-1"
                    />
                    <label htmlFor="health_permit" className="text-sm">
                      I have a valid Hawaii DOH food establishment permit
                    </label>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="insurance"
                    name="insurance"
                    required
                    className="mt-1"
                  />
                  <label htmlFor="insurance" className="text-sm">
                    I carry general liability insurance ($1M minimum)
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn-brutal btn-primary flex items-center gap-2 w-full justify-center sm:w-auto"
                >
                  <Send size={16} />
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
