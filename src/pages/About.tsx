import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About | Food Truck Friday Kona</title>
        <meta
          name="description"
          content="Food Truck Friday Kona started as a weekly parking lot gathering and grew into the Big Island's go-to street food event. Learn our story."
        />
      </Helmet>

      <main className="pt-16">
        {/* ─── HERO ─── */}
        <section className="bg-ink text-bone py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="kicker">About</span>
            <h1 className="font-heading font-bold text-hero uppercase leading-tight mt-4 max-w-3xl">
              THE FRIDAY TRADITION.
            </h1>
            <p className="text-bone/80 text-lg sm:text-xl max-w-2xl mt-6 leading-reading">
              A parking lot, a handful of trucks, and a community that showed
              up hungry. That is how it started. Still is.
            </p>
          </div>
        </section>

        {/* ─── STORY ─── */}
        <section className="bg-bone py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8">
              <div className="card-brutal p-8">
                <h2 className="font-heading font-bold text-h2 uppercase mb-6">
                  HOW IT STARTED.
                </h2>
                <div className="space-y-4 text-lg leading-reading">
                  <p>
                    Food Truck Friday Kona began when a few local truck owners
                    parked together on Kamakaeha Ave and started cooking. No permits
                    committee. No marketing budget. Word got around because the food
                    was good and the parking was free.
                  </p>
                  <p>
                    People brought lawn chairs. Kids ran between the trucks. Someone
                    plugged in a speaker. By month three, the lineup had doubled and
                    the lot was full by 5:30.
                  </p>
                  <p>
                    Today the event runs 52 Fridays a year with 14 rotating vendors,
                    live music, and a crowd that treats it like a weekly block party.
                    The format has not changed because the format works.
                  </p>
                </div>
              </div>

              <div className="bg-yellow border-[3px] border-ink p-8">
                <h2 className="font-heading font-bold text-h2 uppercase mb-6">
                  WHAT WE BELIEVE.
                </h2>
                <div className="space-y-4 text-lg leading-reading">
                  <p>
                    Street food is community infrastructure. A truck in a lot
                    feeding 200 people on a Friday night does more for a
                    neighborhood than a ribbon-cutting ceremony.
                  </p>
                  <p>
                    We keep it simple: good food, fair prices, live music, and
                    enough room for the kids to run. No cover charge. No VIP section.
                    No velvet ropes in a parking lot.
                  </p>
                </div>
              </div>

              <div className="card-brutal overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=500&fit=crop"
                  alt="People gathered around food trucks at an outdoor event"
                  className="w-full h-auto"
                  width={800}
                  height={500}
                  loading="lazy"
                />
              </div>

              <div className="card-brutal p-8">
                <h2 className="font-heading font-bold text-h2 uppercase mb-6">
                  FOR VENDORS.
                </h2>
                <p className="text-lg leading-reading mb-6">
                  We take vendor applications on a rolling basis. If you have
                  a licensed food truck, cart, or pop-up and want a weekly
                  Friday slot, apply and we will talk.
                </p>
                <Link
                  to="/apply"
                  className="btn-brutal btn-primary no-underline"
                >
                  Apply to Vend
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
