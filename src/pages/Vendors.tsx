import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const vendors = [
  {
    name: "Da Smoke Shack",
    type: "BBQ + Smoked Meats",
    desc: "Low and slow brisket, pulled pork, smoked chicken. All wood-fired on-site.",
    image: "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=600&h=400&fit=crop",
    status: "Weekly regular",
  },
  {
    name: "Ono Poke Bowl",
    type: "Fresh Poke + Bowls",
    desc: "Ahi, tako, salmon. Built to order with brown rice or white rice base.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
    status: "Weekly regular",
  },
  {
    name: "Lava Tacos",
    type: "Tacos + Burritos",
    desc: "Al pastor, carnitas, grilled fish. Handmade tortillas on the truck.",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
    status: "Weekly regular",
  },
  {
    name: "Kona Shave Ice",
    type: "Shave Ice + Desserts",
    desc: "Fine shave ice with homemade syrups. Mango, li hing mui, passion fruit, haupia cream.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&h=400&fit=crop",
    status: "Weekly regular",
  },
  {
    name: "Grindz Plate Lunch",
    type: "Hawaiian Plate Lunch",
    desc: "Two scoop rice, mac salad, choice of protein. Kalua pig, chicken katsu, loco moco.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
    status: "Weekly regular",
  },
  {
    name: "Keiki Creamery",
    type: "Ice Cream + Sorbet",
    desc: "Small-batch ice cream using Big Island dairy. Macadamia nut, Kona coffee, guava.",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&h=400&fit=crop",
    status: "Bi-weekly",
  },
  {
    name: "Thai on Wheels",
    type: "Thai Street Food",
    desc: "Pad thai, green curry, sticky rice with mango. Spice level your call.",
    image: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=600&h=400&fit=crop",
    status: "Weekly regular",
  },
  {
    name: "Island Lemonade Co.",
    type: "Fresh Drinks",
    desc: "Pressed lemonade, lilikoi coolers, sugarcane juice. All made on the truck.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed514?w=600&h=400&fit=crop",
    status: "Weekly regular",
  },
];

export default function Vendors() {
  return (
    <>
      <Helmet>
        <title>Vendors | Food Truck Friday Kona</title>
        <meta
          name="description"
          content="Meet the food trucks at Food Truck Friday Kona. BBQ, poke, tacos, plate lunch, shave ice, and more. 14+ vendors rotating weekly."
        />
      </Helmet>

      <main className="pt-16">
        {/* ─── HERO ─── */}
        <section className="bg-pop text-white py-16 sm:py-20 border-b-[3px] border-ink">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="kicker bg-ink text-yellow border-ink">The Lineup</span>
            <h1 className="font-heading font-bold text-hero uppercase leading-tight mt-4">
              THE TRUCKS.
            </h1>
            <p className="text-white/80 text-lg sm:text-xl max-w-xl mt-4 leading-reading">
              14 vendors rotate through our Friday lineup. Here is who to expect
              this week. Lineup subject to change because that is how food
              trucks work.
            </p>
          </div>
        </section>

        {/* ─── VENDOR GRID ─── */}
        <section className="bg-bone py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.map((vendor) => (
                <div key={vendor.name} className="card-brutal overflow-hidden flex flex-col">
                  <div className="aspect-[3/2] overflow-hidden border-b-[3px] border-ink">
                    <img
                      src={vendor.image}
                      alt={`${vendor.name} food truck`}
                      className="w-full h-full object-cover"
                      width={600}
                      height={400}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-heading font-bold text-lg uppercase">
                        {vendor.name}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-wide bg-yellow border-[2px] border-ink px-2 py-0.5 whitespace-nowrap flex-shrink-0">
                        {vendor.status}
                      </span>
                    </div>
                    <p className="font-mono text-xs uppercase tracking-wide text-muted mb-2">
                      {vendor.type}
                    </p>
                    <p className="text-sm text-muted leading-reading flex-1">
                      {vendor.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted text-sm mb-6">
                Want to join the lineup? We take applications year-round.
              </p>
              <Link
                to="/apply"
                className="btn-brutal btn-primary no-underline"
              >
                Apply to Vend
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
