import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { MapPin, Send } from "lucide-react";

export default function Contact() {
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
        <title>Contact | Food Truck Friday Kona</title>
        <meta
          name="description"
          content="Get in touch with Food Truck Friday Kona. Questions about the event, vendor applications, sponsorships, or partnerships."
        />
      </Helmet>

      <main className="pt-16">
        {/* ─── HERO ─── */}
        <section className="bg-ink text-bone py-16 sm:py-20 border-b-[3px] border-ink">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="kicker">Contact</span>
            <h1 className="font-heading font-bold text-hero uppercase leading-tight mt-4">
              TALK TO US.
            </h1>
            <p className="text-bone/80 text-lg sm:text-xl max-w-xl mt-4 leading-reading">
              Questions about the event, vendor spots, or sponsorships.
              Fill out the form and we will get back to you.
            </p>
          </div>
        </section>

        {/* ─── FORM + INFO ─── */}
        <section className="bg-bone py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Form */}
              <div className="lg:col-span-3">
                {submitted ? (
                  <div className="card-brutal p-8 bg-yellow">
                    <h2 className="font-heading font-bold text-2xl uppercase mb-4">
                      MESSAGE SENT.
                    </h2>
                    <p className="text-lg leading-reading">
                      We will get back to you within a few days. See you Friday.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="card-brutal p-6 sm:p-8 space-y-6"
                  >
                    {/* Honeypot */}
                    <div className="absolute -left-[9999px]" aria-hidden="true">
                      <label htmlFor="company_website">
                        Do not fill this out
                        <input
                          type="text"
                          id="company_website"
                          name="company_website"
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="font-heading font-bold text-sm uppercase block mb-2"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="input-brutal w-full"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="font-heading font-bold text-sm uppercase block mb-2"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="input-brutal w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="font-heading font-bold text-sm uppercase block mb-2"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        className="input-brutal w-full"
                      >
                        <option value="">Select one</option>
                        <option value="general">General Question</option>
                        <option value="vendor">Vendor Inquiry</option>
                        <option value="sponsor">Sponsorship</option>
                        <option value="media">Press / Media</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="font-heading font-bold text-sm uppercase block mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className="input-brutal w-full resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-brutal btn-primary flex items-center gap-2 w-full justify-center sm:w-auto"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Info sidebar */}
              <div className="lg:col-span-2 space-y-6">
                <div className="card-brutal p-6">
                  <h3 className="font-heading font-bold uppercase mb-3">
                    FIND US
                  </h3>
                  <a
                    href="https://maps.google.com/?cid=11699502220731997097"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 text-muted hover:text-pop text-sm no-underline transition-colors"
                  >
                    <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                    <span>
                      74-5475 Kamakaeha Ave<br />
                      Kailua-Kona, HI 96740
                    </span>
                  </a>
                </div>

                <div className="bg-yellow border-[3px] border-ink p-6">
                  <h3 className="font-heading font-bold uppercase mb-3">
                    HOURS
                  </h3>
                  <p className="font-mono text-sm uppercase tracking-wide">
                    Every Friday<br />
                    5:00 PM to 8:00 PM
                  </p>
                </div>

                <div className="card-brutal p-6">
                  <h3 className="font-heading font-bold uppercase mb-3">
                    RESPONSE TIME
                  </h3>
                  <p className="text-sm text-muted leading-reading">
                    We reply within 2 business days. For vendor applications,
                    use the dedicated form on the Apply page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
