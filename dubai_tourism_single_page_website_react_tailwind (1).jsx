import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Landmark, Building2, Sun, Clock, Ticket, Search, ExternalLink } from "lucide-react";

// --- Data ------------------------------------------------------------
const PLACES = [
  {
    id: "burj-khalifa",
    name: "Burj Khalifa",
    area: "Downtown Dubai",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1600&auto=format&fit=crop",
    tagline: "World’s tallest skyscraper with sky-high views.",
    description:
      "At 828 meters, Burj Khalifa offers unmatched panoramic views from the At The Top observation decks, immersive exhibits on Dubai’s rise, and nightly fountain shows at its base.",
    highlights: [
      "At The Top (Levels 124/125) & SKY (Level 148)",
      "Dubai Fountain show in the evening",
      "Dining at Atmosphere (Level 122)",
    ],
    bestTime: "Sunset to early night for views and fountain show",
    tickets: "Observation deck tickets start ~AED 179 (variable by level & time)",
    website: "https://www.burjkhalifa.ae/",
  },
  {
    id: "palm-jumeirah",
    name: "Palm Jumeirah",
    area: "Offshore archipelago",
    image:
      "https://images.unsplash.com/photo-1593761594512-41f43b5f572d?q=80&w=1600&auto=format&fit=crop",
    tagline: "Iconic palm‑shaped island home to resorts & beaches.",
    description:
      "An engineering marvel with luxury resorts like Atlantis The Palm, beach clubs, The Pointe dining promenade, and the Palm Monorail connecting hotspots.",
    highlights: [
      "Atlantis Aquaventure & Lost Chambers Aquarium",
      "The View at The Palm (observation deck)",
      "Beach clubs & waterfront dining",
    ],
    bestTime: "Late afternoon to evening",
    tickets: "Public areas are free; attractions priced individually",
    website: "https://www.visitdubai.com/en/places-to-visit/palm-jumeirah",
  },
  {
    id: "dubai-mall",
    name: "The Dubai Mall",
    area: "Downtown Dubai",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
    tagline: "One of the world’s largest malls with attractions.",
    description:
      "Beyond shopping, discover Dubai Aquarium & Underwater Zoo, VR Park, Olympic‑size ice rink, and direct access to Burj Khalifa & Dubai Fountain.",
    highlights: [
      "Dubai Aquarium & Underwater Zoo",
      "Dubai Ice Rink & VR Park",
      "Fashion Avenue luxury wing",
    ],
    bestTime: "Weekdays; evenings for fountain shows",
    tickets: "Mall entry is free; attractions are ticketed",
    website: "https://thedubaimall.com/",
  },
  {
    id: "dubai-creek",
    name: "Dubai Creek & Al Seef",
    area: "Bur Dubai / Deira",
    image:
      "https://images.unsplash.com/photo-1565426873117-532da8e79547?q=80&w=1600&auto=format&fit=crop",
    tagline: "Historic trading waterway with abra rides & souks.",
    description:
      "Ride a traditional wooden abra between Deira and Bur Dubai, explore gold & spice souks, and stroll the modern heritage waterfront at Al Seef.",
    highlights: [
      "Abra crossing (AED 1–2 traditional boats)",
      "Gold & Spice Souks",
      "Al Seef promenade cafes",
    ],
    bestTime: "Late afternoon to evening when it’s cooler",
    tickets: "Abra rides ~AED 1–2; souks free to enter",
    website: "https://www.visitdubai.com/en/places-to-visit/dubai-creek",
  },
  {
    id: "marina",
    name: "Dubai Marina & JBR",
    area: "New Dubai",
    image:
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1600&auto=format&fit=crop",
    tagline: "Glittering skyline, yacht cruises, and The Walk.",
    description:
      "A waterside district with skyscrapers, The Walk at JBR, beach activities, and dhow/yacht cruises offering city views by night.",
    highlights: [
      "Marina Walk & JBR Beach",
      "Ain Dubai views from Bluewaters",
      "Sunset dhow or yacht cruise",
    ],
    bestTime: "Evenings for cooler weather & lights",
    tickets: "Public areas free; cruises & activities vary",
    website: "https://www.visitdubai.com/en/places-to-visit/dubai-marina",
  },
  {
    id: "dubai-frame",
    name: "Dubai Frame",
    area: "Zabeel Park",
    image:
      "https://images.unsplash.com/photo-1596040033229-5e13f1bea3b6?q=80&w=1600&auto=format&fit=crop",
    tagline: "Giant golden frame bridging Old & New Dubai.",
    description:
      "Walk a glass‑floored sky bridge with contrasting views of historic Deira and the modern skyline, plus exhibits on the city’s past and future.",
    highlights: [
      "Glass sky bridge",
      "Dubai Past/Present/Future galleries",
      "Zabeel Park greenery",
    ],
    bestTime: "Golden hour to night",
    tickets: "Adults ~AED 50; children discounted",
    website: "https://www.dubaiframe.ae/",
  },
  {
    id: "museum-future",
    name: "Museum of the Future",
    area: "Sheikh Zayed Road",
    image:
      "https://images.unsplash.com/photo-1667218335072-1210ed005c4c?q=80&w=1600&auto=format&fit=crop",
    tagline: "Futuristic landmark exploring tomorrow’s tech & ideas.",
    description:
      "An immersive museum inside an architectural icon, featuring interactive journeys into space, ecology, well‑being, and future technologies.",
    highlights: [
      "Immersive multi‑sensory exhibits",
      "Striking torus architecture with Arabic calligraphy",
      "Timed entry slots",
    ],
    bestTime: "Morning or late evening slots",
    tickets: "Standard tickets ~AED 149; pre‑booking recommended",
    website: "https://museumofthefuture.ae/",
  },
  {
    id: "al-fahidi",
    name: "Al Fahidi Historic District",
    area: "Bur Dubai",
    image:
      "https://images.unsplash.com/photo-1588072432932-7eb4f57b7b13?q=80&w=1600&auto=format&fit=crop",
    tagline: "Wind‑tower lanes, museums, and traditional cafés.",
    description:
      "A beautifully preserved neighborhood of coral‑stone houses, art galleries, Dubai Museum (Al Fahidi Fort – when open), and cultural tours at SMCCU.",
    highlights: [
      "Wind‑tower architecture",
      "Coffee Museum & art galleries",
      "Cultural meals at SMCCU",
    ],
    bestTime: "Morning or late afternoon",
    tickets: "District is free; museum/tours priced separately",
    website: "https://www.visitdubai.com/en/places-to-visit/al-fahidi-historical",
  },
  {
    id: "desert-safari",
    name: "Desert Safari",
    area: "Dubai Desert Conservation Reserve & surroundings",
    image:
      "https://images.unsplash.com/photo-1512030313241-7a86432d6816?q=80&w=1600&auto=format&fit=crop",
    tagline: "Dune bashing, camel rides, and desert sunsets.",
    description:
      "Classic Dubai experience: 4x4 dune driving, sand‑boarding, camel rides, falconry shows, and BBQ dinners at Bedouin‑style camps under the stars.",
    highlights: [
      "Sunset photography",
      "Sand‑boarding & quad biking options",
      "Stargazing on clear nights",
    ],
    bestTime: "October–April; sunset departures popular",
    tickets: "Tour packages typically AED 150–400+ per person",
    website: "https://www.visitdubai.com/en/things-to-do/tours-and-attractions/desert-safari",
  },
];

// --- Utilities -------------------------------------------------------
const Section = ({ id, children }: { id?: string; children: React.ReactNode }) => (
  <section id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">{children}</section>
);

const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg border border-gray-200 overflow-hidden">{children}</div>
);

// --- Main Component --------------------------------------------------
export default function DubaiTourismSite() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLACES;
    return PLACES.filter((p) =>
      [p.name, p.area, p.tagline, p.description, ...p.highlights]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const activePlace = useMemo(
    () => PLACES.find((p) => p.id === active) || null,
    [active]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-gray-800">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-bold text-xl">
            <Building2 className="w-6 h-6" /> Dubai Tourism
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a className="hover:text-emerald-700" href="#about">About</a>
            <a className="hover:text-emerald-700" href="#places">Iconic Places</a>
            <a className="hover:text-emerald-700" href="#plan">Plan Your Trip</a>
            <a className="hover:text-emerald-700" href="#faq">FAQ</a>
            <a className="hover:text-emerald-700" href="#contact">Contact</a>
          </nav>
          <a
            href="#places"
            className="md:hidden inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-600 text-white shadow"
          >
            Explore <MapPin className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <Section id="home">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl font-black leading-tight">
              Discover <span className="text-emerald-700">Dubai</span> —
              Futuristic Skylines, Heritage Lanes & Desert Magic
            </h1>
            <p className="text-lg text-gray-700">
              Plan your perfect getaway with curated highlights, practical tips, and
              gorgeous visuals of Dubai’s most iconic places — all in one page.
            </p>
            <div className="flex items-center gap-2 p-2 bg-white rounded-2xl border shadow-sm w-full max-w-xl">
              <Search className="w-5 h-5 ml-2" />
              <input
                placeholder="Search places, e.g., Burj, Marina, museum…"
                className="w-full p-3 outline-none rounded-xl"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3 text-sm">
              <a href="#places" className="px-5 py-3 rounded-xl bg-emerald-600 text-white shadow">
                Explore Iconic Places
              </a>
              <a href="#plan" className="px-5 py-3 rounded-xl bg-white border shadow">
                Plan Your Trip
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1498496294664-3c42bd703d5e?q=80&w=1600&auto=format&fit=crop"
              alt="Dubai skyline at dusk with Burj Khalifa"
              className="w-full h-[380px] object-cover rounded-3xl shadow-xl"
            />
          </motion.div>
        </div>
      </Section>

      {/* About */}
      <Section id="about">
        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2">
            <Card>
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-3">About Dubai Tourism</h2>
                <p className="text-gray-700 leading-relaxed">
                  Dubai blends visionary architecture with rich heritage — from the
                  soaring Burj Khalifa to winding lanes of Al Fahidi. Travelers come for
                  world‑class attractions, shopping, cuisine, beaches, and the
                  unforgettable desert. This site gives you an at‑a‑glance guide to the
                  city’s icons with helpful visiting details.
                </p>
                <ul className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
                  <li className="flex items-center gap-2"><Sun className="w-4 h-4"/>Best months: Nov–Mar</li>
                  <li className="flex items-center gap-2"><Clock className="w-4 h-4"/>Weekend: Sat–Sun</li>
                  <li className="flex items-center gap-2"><Landmark className="w-4 h-4"/>Currency: AED (Dirham)</li>
                </ul>
              </div>
            </Card>
          </div>
          <Card>
            <img
              src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1600&auto=format&fit=crop"
              alt="Dubai Marina skyline at night"
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="font-semibold text-lg">Quick Tips</h3>
              <ul className="mt-3 list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Dress modestly in historical districts & mosques.</li>
                <li>Use Dubai Metro/Tram for key areas; taxis are plentiful.</li>
                <li>Book timed tickets for popular attractions in advance.</li>
              </ul>
            </div>
          </Card>
        </div>
      </Section>

      {/* Places */}
      <Section id="places">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-3xl font-extrabold">Iconic Places</h2>
          <p className="text-sm text-gray-600">Showing {filtered.length} of {PLACES.length}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Card>
                <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    <MapPin className="w-4 h-4"/> {p.area}
                  </p>
                  <p className="mt-3 text-gray-700">{p.tagline}</p>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full">Best: {p.bestTime}</span>
                    <span className="px-3 py-1 bg-amber-50 border border-amber-200 rounded-full flex items-center gap-1"><Ticket className="w-3 h-3"/> {p.tickets}</span>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => setActive(p.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white"
                    >
                      Details
                    </button>
                    <a
                      href={p.website}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-xl bg-white border flex items-center gap-2"
                    >
                      Official <ExternalLink className="w-4 h-4"/>
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Plan Your Trip */}
      <Section id="plan">
        <h2 className="text-3xl font-extrabold mb-6">Plan Your Trip</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2">When to Visit</h3>
              <p className="text-gray-700 text-sm">
                Peak season is November–March with pleasant weather and outdoor
                events. Shoulder months (Oct/Apr) are warm but manageable; summer
                (May–Sep) is hot — prioritize indoor attractions.
              </p>
            </div>
          </Card>
          <Card>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2">Getting Around</h3>
              <p className="text-gray-700 text-sm">
                The Metro connects the airport, Downtown, Dubai Marina, and more.
                Taxis and ride‑shares are abundant. For historic areas, hop on an
                <em>abra</em> across the creek.
              </p>
            </div>
          </Card>
          <Card>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2">Money & Etiquette</h3>
              <p className="text-gray-700 text-sm">
                Currency is AED. Cards are widely accepted. Dress modestly in
                heritage areas, ask permission before photographing people, and
                avoid public displays of affection.
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <h2 className="text-3xl font-extrabold mb-6">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              q: "Do I need a visa to visit Dubai?",
              a: "Visa rules vary by nationality and trip purpose. Many travelers receive visa‑on‑arrival; always check official UAE government sources before you book.",
            },
            {
              q: "What’s the dress code?",
              a: "Casual wear is fine in malls and resorts. Dress modestly (shoulders/knees covered) in heritage areas and when visiting mosques.",
            },
            {
              q: "Is Dubai family‑friendly?",
              a: "Yes. Attractions like aquariums, beaches, theme parks, and desert camps cater to families with children of all ages.",
            },
            {
              q: "How many days are enough?",
              a: "With 3–4 days you can see the highlights (Downtown, Marina, Creek, desert). A week lets you explore at a relaxed pace.",
            },
          ].map((item, i) => (
            <Card key={i}>
              <details className="p-6">
                <summary className="font-semibold cursor-pointer">{item.q}</summary>
                <p className="mt-3 text-sm text-gray-700">{item.a}</p>
              </details>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <h2 className="text-3xl font-extrabold mb-6">Contact & Newsletter</h2>
        <Card>
          <form className="p-6 grid md:grid-cols-3 gap-4">
            <input className="p-3 rounded-xl border" placeholder="Your Name" />
            <input className="p-3 rounded-xl border" placeholder="Email" type="email" />
            <button type="button" className="p-3 rounded-xl bg-emerald-600 text-white">Subscribe</button>
            <textarea className="md:col-span-3 p-3 rounded-xl border" rows={4} placeholder="Ask a question…" />
            <button type="button" className="md:col-span-3 p-3 rounded-xl bg-black text-white">Send</button>
          </form>
        </Card>
      </Section>

      {/* Footer */}
      <footer className="mt-10 border-t border-gray-200">
        <Section>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
            <p>© {new Date().getFullYear()} Dubai Tourism (Demo). For planning inspiration only.</p>
            <p>Images courtesy of Unsplash photographers.</p>
          </div>
        </Section>
      </footer>

      {/* Modal */}
      {activePlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setActive(null)}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Card>
              <img src={activePlace.image} alt={activePlace.name} className="w-full h-56 object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold">{activePlace.name}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1 mt-1"><MapPin className="w-4 h-4"/> {activePlace.area}</p>
                  </div>
                  <button onClick={() => setActive(null)} className="px-3 py-1 rounded-lg bg-gray-100 border">Close</button>
                </div>
                <p className="mt-4 text-gray-700">{activePlace.description}</p>
                <h4 className="mt-5 font-semibold">Highlights</h4>
                <ul className="mt-2 grid sm:grid-cols-2 gap-2 text-sm list-disc list-inside text-gray-700">
                  {activePlace.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
                <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
                  <div className="px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-xl">Best Time: {activePlace.bestTime}</div>
                  <div className="px-3 py-2 bg-amber-50 border border-amber-200 rounded-xl">Tickets: {activePlace.tickets}</div>
                </div>
                <div className="mt-5 flex gap-3">
                  <a href={activePlace.website} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-emerald-600 text-white flex items-center gap-2">Visit Official <ExternalLink className="w-4 h-4"/></a>
                  <button onClick={() => setActive(null)} className="px-4 py-2 rounded-xl bg-white border">Close</button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
}
