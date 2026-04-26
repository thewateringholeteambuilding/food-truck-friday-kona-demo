import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { MapPin, Clock, Music, Utensils, ChevronRight } from "lucide-react";

const stats = [
  { number: "14", label: "Trucks Weekly" },
  { number: "52", label: "Fridays a Year" },
  { number: "3", label: "Hours of Grind" },
  { number: "1", label: "Kona Location" },
];

const featuredTrucks = [
  {
    name: "Da Smoke Shack",
    type: "BBQ + Smoked Meats",
    image: "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=600&h=400&fit=crop",
  },
  {
    name: "Ono Poke Bowl",
    type: "Fresh Poke + Bowls",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
  },
  {
    name: "Lava Tacos",
    type: "Tacos + Burritos",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
  },
  {
    name: "Kona Shave Ice",
    type: "Shave Ice + Desserts",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&h=400&fit=crop",
  },
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Food Truck Friday Kona | Weekly Street Food, Kailua-Kona</title>
        <meta
          name="description"
          content="Weekly food truck gathering in Kailua-Kona, Big Island. 14+ trucks, live music, community vibes every Friday on Kamakaeha Ave. Come hungry."
        />
      </Helmet>

      <main className="pt-16">
        {/* ─── HERO ─── */}
        <section className="relative bg-ink text-bone overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1567129937968-cdad8f07e2f8?w=1600&h=900&fit=crop"
              alt="Food trucks lined up at an outdoor event with string lights"
              className="w-full h-full object-cover opacity-30"
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
            <span className="kicker mb-6">Every Friday in Kona</span>
            <h1 className="font-heading font-bold text-hero uppercase leading-tight mt-4 max-w-4xl">
              STREET FOOD.<br />
              LIVE MUSIC.<br />
              EVERY FRIDAY.
            </h1>
            <p className="text-bone/80 text-lg sm:text-xl max-w-xl mt-6 leading-reading">
              14 trucks. One parking lot. Kamakaeha Ave, Kailua-Kona.
              Bring your appetite and a lawn chair. 5 PM to 8 PM.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://maps.google.com/?cid=11699502220731997097"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal btn-primary no-underline"
              >
                Get Directions
              </a>
              <Link
                to="/vendors"
                className="btn-brutal btn-outline bg-bone text-ink no-underline"
              >
                See the Trucks
              </Link>
            </div>
          </div>
        </section>

        {/* ─── STATS STRIP ─── */}
        <section className="bg-yellow border-y-[3px] border-ink">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`py-6 px-4 text-center ${
                    i < stats.length - 1 ? "md:border-r-[3px] border-ink" : ""
                  } ${i < 2 ? "border-b-[3px] md:border-b-0 border-ink" : ""}`}
                >
                  <div className="font-heading font-bold text-4xl sm:text-5xl text-ink">
                    {stat.number}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-wide text-ink/70 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── WHAT TO EXPECT ─── */}
        <section className="bg-bone py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="kicker">What to Expect</span>
            <h2 className="font-heading font-bold text-h2 uppercase mt-4 mb-10">
              FOOD. MUSIC. PEOPLE. REPEAT.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Utensils size={28} />,
                  title: "14+ Trucks",
                  desc: "Local food trucks rotating weekly. Hawaiian plate lunch, tacos, poke, BBQ, dessert, and more.",
                },
                {
                  icon: <Music size={28} />,
                  title: "Live Music",
                  desc: "Local musicians play from 5 to 8 PM. Acoustic, reggae, slack key guitar.",
                },
                {
                  icon: <MapPin size={28} />,
                  title: "One Location",
                  desc: "74-5475 Kamakaeha Ave, Kailua-Kona. Free parking. Outdoor seating. Keiki-friendly.",
                },
                {
                  icon: <Clock size={28} />,
                  title: "Every Friday",
                  desc: "5 PM to 8 PM, rain or shine. No tickets needed. Walk up, eat, talk story.",
                },
              ].map((item) => (
                <div key={item.title} className="card-brutal p-6">
                  <div className="bg-yellow w-12 h-12 flex items-center justify-center border-[3px] border-ink mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg uppercase mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm leading-reading">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FEATURED TRUCKS ─── */}
        <section className="bg-surface border-y-[3px] border-ink py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="kicker">The Lineup</span>
                <h2 className="font-heading font-bold text-h2 uppercase mt-4">
                  FRIDAY REGULARS.
                </h2>
              </div>
              <Link
                to="/vendors"
                className="btn-brutal btn-outline no-underline text-sm flex items-center gap-2"
              >
                All Vendors <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTrucks.map((truck) => (
                <div key={truck.name} className="card-brutal overflow-hidden">
                  <div className="aspect-[3/2] overflow-hidden border-b-[3px] border-ink">
                    <img
                      src={truck.image}
                      alt={`${truck.name} food truck`}
                      className="w-full h-full object-cover"
                      width={600}
                      height={400}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-lg uppercase">
                      {truck.name}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-wide text-muted mt-1">
                      {truck.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── LOCATION + MAP ─── */}
        <section className="bg-bone py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <span className="kicker">Location</span>
                <h2 className="font-heading font-bold text-h2 uppercase mt-4 mb-6">
                  KAMAKAEHA AVE. KONA.
                </h2>
                <div className="space-y-4 text-lg leading-reading">
                  <p>
                    74-5475 Kamakaeha Ave, Kailua-Kona, HI 96740.
                    Off the main highway, plenty of free parking.
                  </p>
                  <p>
                    Look for the trucks, the string lights, and the smell of
                    smoke and garlic. You will find us.
                  </p>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://maps.google.com/?cid=11699502220731997097"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brutal btn-primary no-underline"
                  >
                    Open in Maps
                  </a>
                </div>

                <div className="mt-8 p-4 bg-yellow border-[3px] border-ink">
                  <h3 className="font-heading font-bold uppercase text-sm mb-2">
                    PARKING
                  </h3>
                  <p className="text-sm">
                    Free lot parking on-site. Street parking also available
                    along Kamakaeha Ave. Come early for best spots.
                  </p>
                </div>
              </div>

              <div className="card-brutal overflow-hidden">
                <div className="aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800&h=600&fit=crop"
                    alt="Outdoor food truck gathering at sunset"
                    className="w-full h-full object-cover"
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CTA BAND ─── */}
        <section className="bg-pop text-white border-y-[3px] border-ink py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold text-h2 uppercase mb-4">
              GOT A TRUCK? JOIN THE LINEUP.
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              We are always looking for new vendors. Apply and we will
              get you on the schedule.
            </p>
            <Link
              to="/apply"
              className="btn-brutal btn-yellow no-underline"
            >
              Apply to Vend
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
