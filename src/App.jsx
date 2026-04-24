import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  Truck,
  Phone,
  Anchor,
  Mail,
  ChevronRight,
  Menu,
  X,
  CheckCircle,
  Clock,
  Search,
  MapPin,
  Building2,
  Network,
  Fish,
  UtensilsCrossed,
  Hotel,
  ChefHat,
  Building,
} from "lucide-react";

// ==========================================
// 1. EXTRACTED WEBSITE DATA (JSON STRUCTURE)
// ==========================================
const siteData = {
  company: {
    name: "North Rip Trading",
    tagline: "Wholesale Seafood",
    phones: ["646-926-0194"],
    emails: [
      { name: "General Sales", address: "sales@northriptrading.com" },
      { name: "Andrew Szamborski", address: "andrew@northriptrading.com" },
      { name: "Adam Szamborski", address: "adam@northriptrading.com" },
      { name: "Anthony Bove", address: "anthony@northriptrading.com" },
    ],
    ordering_methods: ["Email", "Phone Voice", "Text Messaging"],
    marketing: "Let us help you setup your wholesale delivery account today!",
  },
  catalog: {
    "Fresh Seafood": [
      "Arctic Char 2/4 5.95-6.95, 4/6",
      "Bait (Whitefish) 10lb + 20lb",
      "Black Sea Bass",
      "Blue Fish",
      "Bronzini 400/600gr, (Greece)",
      "Bronzini 600/800gr, (Greece)",
      "Bronzini 800/1000gr, (Greece)",
      "Clams 100ct Little Neck, (NY, CT, NJ)",
      "Clams 100ct Little Neck, (VA)",
      "Clams Manilla",
      "Clams Razor",
      "Clams Steamers (Purged)",
      "Clams Cockles",
      "Crabs Soft Hotels (April - September)",
      "Crabs Soft Primes (April - September)",
      "Crabs Soft Jumbos (April - September)",
      "Crabmeat Maryland / Florida Jumbo Lump & Lump",
      "Crabmeat Ecuador Jumbo Lump & Lump",
      "Crab Meat Pasteurized Jumbo Lump (Indonesia)",
      "Crabmeat Pasteurized Super Lump (Indonesia)",
      "Crabmeat Pasteurized Lump (Indonesia)",
      "Crabmeat Pasteurized Special (Indonesia)",
      "Crabmeat Pasteurized Clawmeat (Indonesia)",
      "Crabmeat Peeky Toe (Maine)",
      "Crawfish 6.50",
      "Dorado 400/600gr, (Greece)",
      "Dorado 600/800gr, (Greece)",
      "Fluke Jumbo (Montauk, NY)",
      "Grouper Red, (Florida)",
      "Halibut (Nova Scotia, Canada)",
      "Hamachi",
      "Hake/Marlusa",
      "John Dory (imported)",
      "Lobster Hard Shell, (Canada) 1.25lb, 1.5lb, 2+lb",
      "Mahi Mahi",
      "Monkfish Tails",
      "Mussels PEI Large",
      "Orange Roughy",
      "Pompano Florida",
      "Periwinkles (Snails)",
      "Red Snapper (Florida) 1-2lb, 2-4lb, 4-8lb, 8-10lb, 10+lb",
      "Red Snapper (Mexico) 1-2lb, 2-4lb, 4-6lb, 8-10lb",
      "Red Snapper (Trinidad) 1-2lb, 2-4lb, 4-6lb, 8-10lb",
      "Pink Snapper (New Zealand) 1-2lb, 2-3lb",
      "Salmon Atlantic (Canada) 8-10lb, 10-12lb, 12-14lb, 14-16lb, 16-18lb, 18+lb",
      "Salmon Scottish (Farrow Islands, UK) 5-6kg, 6/7kg, 7-8kg",
      "Salmon King (New Zealand)",
      "Salmon Wild King",
      "Salmon Wild Troll Caught King",
      "Sardines (Portugal) 4.75. 14lb units",
      "Scallops (Nantucket Bays, MA) (October - March)",
      "Scallops Mexican Bays",
      "Scallop U/10 Dry (Barnegat, NJ)",
      "Scallop U/12 Dry (Barnegat, NJ)",
      "Scallop U/10 Wet",
      "Scallops in Shell",
      "Shrimp Fresh (Florida, Gulf) U/15",
      "Shrimp Fresh (Florida, Gulf) 16/20",
      "Skate Wings, (Chattam, MA)",
      "Smelts",
      "Stone Claws (Florida) (October - March)",
      "Striped Bass Wild (Local)",
      "Squid- Medium, (Montauk, NY)",
      "Squid cleaned fresh (10 lb case)",
      "Squid Ink 16 oz",
      "Sword (Atlantic)",
      "Tuna Yellowfin #1",
      "Tuna Yellowfin 2+",
      "Tuna Yellowfin #2",
      "Turbot 2/3",
      "Tilefish, (Montauk, NY)",
      "Tilefish Grey",
      "Trout Tazmanian, (Australia)",
      "Trout Ocean (Canada & Scottish)",
      "Trout Brook (Idaho)",
      "Uni (East & West Coast)",
    ],
    Oysters: {
      "East Coast Oysters": [
        "Fisher Island 100ct NY",
        "Fire River 100ct NB",
        "Little Shemogue 100ct NB",
        "Peacock Cove 100ct NB",
        "Blackberry Point 100ct PEI",
        "Wiley Point 100ct ME",
        "Wianno/Martha's Vineyard 100ct MA",
        "Pemaquid 100ct ME",
        "Island Creek/Wellfleet 100ct MA",
        "Beau Soleil 100ct NB",
        "Saint Simon 100ct NB",
        "Caraquet 100ct NB",
        "Village Bay 100ct NB",
        "Blue Point 100ct CT - NY",
        "Malpaque 100ct PEI",
        "Apalachicola 100ct Fla.",
        "Virginia 100ct NJ",
        "Naskatucket 100ct MA",
        "Portage Island NB",
        "Salt Pond 100ct RI",
        "Pine Island 100ct NY",
        "Barnstable 100ct MA",
        "Bagaduece 100ct ME",
        "Northern Silver 100ct PEI",
        "Hemlock 100ct CT",
        "Pipes Cove 100ct NY",
        "North Point 100ct PEI",
        "Raspberry Point 100ct PEI",
        "Mill Point 100ct PEI",
        "Conway Cup 100ct PEI",
        "Antigonish 100ct RI",
        "Salt Aire 100ct PEI",
        "Shiny Sea 100ct PEI",
        "Pickle Point 100ct PEI",
        "Nantucket Sound 100ct MA",
        "Spinney Creek 100ct MA",
        "Buzzard Bay 100ct ME",
        "Peter's Point 100ct MA",
        "Watch Hill 100ct RI",
      ],
      "West Coast Oysters": [
        "Kumomoto 120ct WA",
        "Kumomoto Taylor (Extra Fancy) 120ct WA",
        "Kusshi 120ct WA",
        "Discovery Bay 120ct WA",
        "Quilcene 120ct WA",
        "Sunset Beach 120ct WA",
        "Pebble Beach 120ct WA",
        "Belon 50ct WA",
        "Rocky Pass 120ct WA",
        "Fanny Bay 120ct WA",
        "Malaspina 120ct WA",
        "Miyagi 120ct WA",
        "Chef Creek 120ct WA",
        "Evening Cove 120ct WA",
        "Snow Creek 120ct WA",
        "Skookum 120ct WA",
        "Gold Creek 120ct WA",
        "Peale Passage 120ct WA",
        "Deer Creek 120ct WA",
        "Hunter Point 120ct WA",
        "Hama Hama 120ct WA",
        "Sister Point 120ct WA",
        "Willapa Bay 120ct WA",
        "Westcott 120ct WA",
        "Nisqually 120ct WA",
        "Pickering Passage 120ct WA",
        "Totten Inlet 120ct WA",
        "Denotta 120ct WA",
        "Barron Cove 120ct BC",
        "Reach Point 120ct WA",
        "Day Bob Bay 120ct WA",
        "East Day Bob Bay 120ct WA",
        "Gigamoto 120ct WA",
      ],
    },
    "Caviar and Smoked Fish": {
      "Caviar & Roe": [
        "Beluga",
        "Osetra",
        "Sevruga",
        "Paddlefish",
        "Red Lumpfish",
        "Black Lumpfish",
        "Salmon Roe",
        "Trout Roe",
        "Tobiko Green",
        "Tobiko Red",
        "Tobiko Orange",
        "Tobiko Black",
        "Tobiko Yellow",
      ],
      "Smoked Fish (Featuring Catsmo)": [
        "Smoked Salmon Nova",
        "Smoked Salmon Atlantic",
        "Smoked Salmon Scottish",
        "Smoked Salmon Gravlax",
        "Smoked Salmon Pastrami",
        "Whitefish",
        "Smoked Trout (Whole & Fillet)",
        "Mackeral Peppered",
        "Smoked Sturgeon",
        "Smoked Sable",
      ],
    },
    "Frozen Seafood": {
      "Shrimp & Prawns": [
        "U/7 Shell on Head off",
        "U/8 Shell on Head off",
        "U/10 Shell on Head off",
        "U/12 Shell on Head off",
        "U/15 Shell on Head off",
        "16/20 Shell on Head off (Tail on P&D, Tail off P&D)",
        "21/25 Shell on Head off (Tail on P&D, Tail off P&D)",
        "26/30 Shell on Head off (Tail on P&D, Tail off P&D)",
        "31/35 Shell on Head off (Tail on P&D, Tail off P&D)",
        "36/40 Shell on Head off (Tail on P&D, Tail off P&D)",
        "41/50 Shell on Head off (Tail on P&D, Tail off P&D)",
        "51/60 Shell on Head off (Tail on P&D, Tail off P&D)",
        "61/70 Shell on Head off (Tail on P&D, Tail off P&D)",
        "71/90 Shell on Head off (Tail on P&D, Tail off P&D)",
        "150/200 Shell off (Tail off P&D)",
        "Broken Shrimp Bee Gee Brand",
        "Rock Shrimp (Mexico)",
        "Prawns 10/20 Head On (per 2.2lbs)",
        "Prawns 20/30 Head On (per 2.2lbs)",
      ],
      "Squid & Octopus": [
        "Squid Domestic Tubes & Tentacles (30lb case)",
        "Squid Imported Tubes & Tentacles (30lb case)",
        "Squid Domestic Tubes only (30lb case)",
        "Squid Imported Tubes only (30lb case)",
        "Octopus Baby 16/20 24lb",
        "Octopus 1/2",
        "Octopus 2/4",
        "Octopus 4/6",
        "Octopus 6/8",
        "Cuttle Fish 1/2 Cleaned",
      ],
      "Crab, Lobster & Shellfish": [
        "King Crab Legs 14/17",
        "King Crab Legs 9/12",
        "King Crab Legs 7/9",
        "Langostino G-1 2/4",
        "Langostino G-2 5/7",
        "Lobster Knuckle and Claw (12lb case)",
        "Lobster Bodies (25lb case)",
      ],
      Fish: [
        "Black Cod",
        "Chilean Sea Bass",
        "Mahi, fillet",
        "Red Snapper 8/10oz fillet",
        "Tuna Saku Block 10lb case",
        "Tuna 6oz, 8oz 10lb case",
        "Tilapia fillet 10lb case",
        "Corvina fillet",
      ],
    },
  },
};

const trustedPartners = [
  { name: "NYU Hospitals", icon: Building2 },
  { name: "Meta", icon: Network },
  { name: "The Ocean Grill", icon: Fish },
  { name: "Le Bernardin", icon: UtensilsCrossed },
  { name: "City Health Network", icon: Building },
  { name: "Grand Plaza Hotel", icon: Hotel },
  { name: "Culinary Institute", icon: ChefHat },
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

// ==========================================
// 2. MAIN APPLICATION COMPONENT
// ==========================================
function HomePage() {
  const [activeMenu, setActiveMenu] = useState("Fresh Seafood");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    inquiry: "Wholesale Delivery Setup",
    description: "",
  });

  // Handle Scroll for Header Styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Received. A representative will contact you shortly.");
    setFormData({
      name: "",
      phone: "",
      email: "",
      inquiry: "Wholesale Delivery Setup",
      description: "",
    });
  };

  const navCategories = Object.keys(siteData.catalog);
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Helper function to highlight text based on search query
  const renderHighlightedText = (text, highlight) => {
    const query = highlight.trim();

    if (!query) return text;

    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark
          key={i}
          className="bg-yellow-300 text-slate-900 font-bold px-1 rounded"
        >
          {part}
        </mark>
      ) : (
        part
      ),
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#e60000] selection:text-white">
      {/* Required CSS for the infinite marquee */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `,
        }}
      />

      {/* ----------------- HEADER & NAVIGATION ----------------- */}
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 border-b-4 border-[#001f5b] ${isScrolled ? "bg-white shadow-lg py-2" : "bg-white py-4"}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo Recreation based on user image */}
          <div
            className="flex flex-col items-start cursor-pointer"
            onClick={scrollToTop}
          >
            <h1 className="text-3xl md:text-4xl font-serif italic text-[#001f5b] font-bold leading-none tracking-tight">
              North Rip Trading
            </h1>
            <div className="bg-[#e60000] mt-1 px-3 py-1 inline-block">
              <span className="text-white font-serif italic text-sm md:text-base leading-none block">
                Wholesale Seafood
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6">
              {navCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveMenu(cat);
                    scrollToSection("catalog-section");
                  }}
                  className={`text-sm font-bold uppercase tracking-wider pb-1 border-b-2 transition-colors ${activeMenu === cat ? "border-[#e60000] text-[#001f5b]" : "border-transparent text-slate-500 hover:text-[#001f5b]"}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 pl-6 border-l-2 border-slate-200">
              <a
                href={`tel:${siteData.company.phones[0]}`}
                className="font-bold text-[#001f5b] flex items-center gap-2 hover:text-[#e60000] transition-colors"
              >
                <Phone size={18} /> {siteData.company.phones[0]}
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="bg-[#e60000] hover:bg-[#c40000] text-white text-sm font-bold uppercase tracking-widest px-6 py-3 transition-colors"
              >
                Inquire Today
              </button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-[#001f5b]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#001f5b] border-b-4 border-[#e60000] flex flex-col p-6 shadow-xl">
            {navCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveMenu(cat);
                  setMobileMenuOpen(false);
                  scrollToSection("catalog-section");
                }}
                className="text-white text-left text-lg font-bold py-3 border-b border-white/10"
              >
                {cat}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToSection("contact");
              }}
              className="mt-6 bg-[#e60000] hover:bg-[#c40000] text-center text-white font-bold uppercase py-4 transition-colors"
            >
              Inquire Today
            </button>
          </div>
        )}
      </header>

      {/* ----------------- HERO SECTION (B2B Focused) ----------------- */}
      <section className="relative w-full h-[85vh] min-h-[600px] bg-[#001f5b] flex items-center mt-[90px] lg:mt-[100px]">
        {/* Placeholder for High-Quality B2B Delivery/Warehouse Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          poster="https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        >
          {/* Note: Provide actual video source here */}
          <source
            src="https://cdn.pixabay.com/video/2020/05/24/40061-424754593_large.mp4"
            type="video/mp4"
          />
        </video>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#e60000] text-white px-4 py-1.5 font-bold text-sm tracking-widest uppercase mb-6">
              <Truck size={16} /> Delivering 6 Days A Week
            </div>
            <h2 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-6">
              Premium Seafood for High-Volume Kitchens.
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-slate-300 font-light border-l-4 border-[#e60000] pl-6 py-2">
              From the Fulton Fish Market to your back door. Supplying New
              York's finest restaurants, chefs, and hospitals with
              uncompromising quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex justify-center items-center bg-[#e60000] hover:bg-white hover:text-[#e60000] text-white font-bold text-lg py-4 px-8 transition-colors"
              >
                Request Wholesale Pricing
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("catalog-section")}
                className="inline-flex justify-center items-center bg-transparent border-2 border-white hover:bg-white hover:text-[#001f5b] text-white font-bold text-lg py-4 px-8 transition-colors"
              >
                View Catalog
              </button>
            </div>
          </div>

          {/* Value Prop Box overlaid on video */}
          <div className="hidden lg:block bg-white text-[#001f5b] p-10 border-l-8 border-[#e60000] shadow-2xl ml-auto max-w-md">
            <h3 className="text-2xl font-serif font-bold mb-6">
              Why Partner With Us?
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Clock className="text-[#e60000] shrink-0 w-6 h-6" />
                <div>
                  <h4 className="font-bold text-lg">24/7 Support</h4>
                  <p className="text-slate-600 text-sm mt-1">
                    Someone is always available to take your call or adjust your
                    order.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="text-[#e60000] shrink-0 w-6 h-6" />
                <div>
                  <h4 className="font-bold text-lg">Reliable Sourcing</h4>
                  <p className="text-slate-600 text-sm mt-1">
                    Direct access to the best catches, ensuring consistent
                    wholesale supply.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-[#e60000] shrink-0 w-6 h-6" />
                <div>
                  <h4 className="font-bold text-lg">Unmatched Quality</h4>
                  <p className="text-slate-600 text-sm mt-1">
                    Sourcing fresh, frozen, wild-caught, and farm-raised
                    globally.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ----------------- TRUSTED PARTNERS CAROUSEL ----------------- */}
      <section className="bg-white border-b-4 border-slate-200 py-8 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 mb-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 text-center">
            Trusted By Industry Leaders
          </h3>
        </div>

        {/* Carousel Container */}
        <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex animate-scroll items-center gap-16 pr-16 w-max">
            {/* Render array twice for seamless loop */}
            {[...trustedPartners, ...trustedPartners].map((partner, idx) => {
              const Icon = partner.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-default min-w-max"
                >
                  <Icon className="w-8 h-8 text-[#001f5b]" />
                  <span className="text-xl font-bold font-serif text-slate-700">
                    {partner.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------- CATALOG / MENU SECTION ----------------- */}
      <section id="catalog-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#001f5b] mb-4">
              Our Offerings
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Browse our extensive inventory of fresh fish, shellfish, and
              frozen goods structured for commercial culinary use.
            </p>
          </div>

          {/* Desktop Category Tabs */}
          <div className="hidden md:flex flex-wrap justify-center gap-4 mb-12">
            {navCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveMenu(cat)}
                className={`px-8 py-4 text-lg font-bold transition-all border-2 ${activeMenu === cat ? "bg-[#001f5b] text-white border-[#001f5b]" : "bg-slate-50 text-[#001f5b] border-slate-200 hover:border-[#001f5b]"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile Category Select */}
          <div className="md:hidden mb-8">
            <select
              value={activeMenu}
              onChange={(e) => setActiveMenu(e.target.value)}
              className="w-full p-4 text-lg font-bold text-[#001f5b] bg-slate-50 border-2 border-slate-200 outline-none focus:border-[#001f5b] appearance-none"
            >
              {navCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-12">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-slate-400" size={24} />
            </div>
            <input
              type="text"
              placeholder={`Search ${activeMenu}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border-2 border-slate-200 focus:border-[#001f5b] outline-none transition-colors bg-slate-50 focus:bg-white text-slate-900 font-medium"
            />
          </div>

          {/* Dynamic Content Area based on Selected Tab */}
          <div className="bg-slate-50 p-6 md:p-10 border-t-4 border-[#e60000]">
            {/* If Flat List (Fresh Seafood) */}
            {Array.isArray(siteData.catalog[activeMenu]) && (
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-slate-200">
                  <h3 className="text-3xl font-serif font-bold text-[#001f5b]">
                    {activeMenu}
                  </h3>
                  <span className="text-sm font-bold text-slate-500 bg-slate-200 px-3 py-1 rounded-full">
                    {
                      siteData.catalog[activeMenu].filter((item) =>
                        item.toLowerCase().includes(searchQuery.toLowerCase()),
                      ).length
                    }{" "}
                    Items
                  </span>
                </div>

                {siteData.catalog[activeMenu].filter((item) =>
                  item.toLowerCase().includes(searchQuery.toLowerCase()),
                ).length === 0 ? (
                  <div className="text-center py-12 text-slate-500 text-lg">
                    No items found matching "{searchQuery}"
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {siteData.catalog[activeMenu]
                      .filter((item) =>
                        item.toLowerCase().includes(searchQuery.toLowerCase()),
                      )
                      .map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white border-2 border-slate-200 hover:border-[#001f5b] p-4 flex items-center gap-3 transition-colors group"
                        >
                          <div className="w-2 h-2 bg-[#e60000] shrink-0 group-hover:scale-150 transition-transform"></div>
                          <span className="text-slate-700 font-medium leading-tight">
                            {renderHighlightedText(item, searchQuery)}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* If Nested Categories (Oysters, Caviar, Frozen) */}
            {!Array.isArray(siteData.catalog[activeMenu]) && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {Object.entries(siteData.catalog[activeMenu])
                  .map(([subCat, items]) => ({
                    subCat,
                    items: items.filter((item) =>
                      item.toLowerCase().includes(searchQuery.toLowerCase()),
                    ),
                  }))
                  .filter((group) => group.items.length > 0)
                  .map((group, idx) => (
                    <div
                      key={idx}
                      className="bg-white border-2 border-slate-200 shadow-sm overflow-hidden flex flex-col h-full"
                    >
                      <div className="bg-[#001f5b] p-4 border-b-4 border-[#e60000] flex justify-between items-center">
                        <h3 className="text-xl font-serif font-bold text-white">
                          {group.subCat}
                        </h3>
                        <span className="text-xs font-bold text-white/70 bg-white/10 px-2 py-1">
                          {group.items.length}
                        </span>
                      </div>
                      <div className="p-6 grow bg-white">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                          {group.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start text-slate-700 group cursor-default"
                            >
                              <span className="text-[#e60000] mr-2 font-bold group-hover:translate-x-1 transition-transform">
                                +
                              </span>
                              <span className="font-medium text-sm leading-tight pt-0.5">
                                {renderHighlightedText(item, searchQuery)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}

                {Object.entries(siteData.catalog[activeMenu]).every(
                  ([, items]) =>
                    items.filter((item) =>
                      item.toLowerCase().includes(searchQuery.toLowerCase()),
                    ).length === 0,
                ) && (
                  <div className="col-span-full text-center py-12 text-slate-500 text-lg">
                    No items found matching "{searchQuery}"
                  </div>
                )}
              </div>
            )}

            <div className="mt-12 text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">
                Looking for something specific?
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-block border-2 border-[#001f5b] text-[#001f5b] hover:bg-[#001f5b] hover:text-white font-bold py-3 px-8 transition-colors"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- HIGH CONVERTING CONTACT SECTION ----------------- */}
      <section
        id="contact"
        className="relative bg-[#001f5b] text-white py-20 border-t-4 border-[#e60000]"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left: Contact Info */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Open an Account
            </h2>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Join hundreds of top tier restaurants and institutions. Fill out
              the form to request wholesale pricing and discuss your delivery
              needs.
            </p>

            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-[#e60000] mb-3">
                  Direct Ordering
                </h4>
                <p className="text-lg flex items-center gap-3 mb-2">
                  <Phone className="text-slate-400" size={20} />{" "}
                  <strong>Call/Text:</strong> {siteData.company.phones[0]}
                </p>
                <p className="text-lg flex items-center gap-3">
                  <Mail className="text-slate-400" size={20} />{" "}
                  <strong>Email:</strong> {siteData.company.emails[0].address}
                </p>
              </div>

              <div className="pt-8 border-t border-white/20">
                <h4 className="text-sm font-bold uppercase tracking-widest text-[#e60000] mb-3">
                  Sales Representatives
                </h4>
                <ul className="space-y-3 text-slate-300">
                  {siteData.company.emails.slice(1).map((rep, idx) => (
                    <li key={idx}>
                      <strong>{rep.name}</strong> - {rep.address}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: The Form */}
          <div className="lg:col-span-3 bg-white text-[#001f5b] p-8 md:p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                    Business Name / Contact
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="p-4 bg-slate-50 border-2 border-slate-200 focus:border-[#001f5b] focus:bg-white outline-none transition-all"
                    placeholder="e.g. John Doe - The Ocean Grill"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="p-4 bg-slate-50 border-2 border-slate-200 focus:border-[#001f5b] focus:bg-white outline-none transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="p-4 bg-slate-50 border-2 border-slate-200 focus:border-[#001f5b] focus:bg-white outline-none transition-all"
                    placeholder="purchasing@restaurant.com"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                    Product Inquiry Option
                  </label>
                  <div className="relative">
                    <select
                      name="inquiry"
                      value={formData.inquiry}
                      onChange={handleInputChange}
                      className="w-full p-4 pr-10 bg-slate-50 border-2 border-slate-200 focus:border-[#001f5b] focus:bg-white outline-none transition-all appearance-none cursor-pointer font-bold"
                    >
                      <option value="Wholesale Delivery Setup">
                        Wholesale Delivery Setup
                      </option>
                      <option value="Pricing Inquiry">Pricing Inquiry</option>
                      <option value="Specific Product Sourcing">
                        Specific Product Sourcing
                      </option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                    {/* Custom Select Arrow */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#001f5b]">
                      <svg
                        className="fill-current h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                  Description / Delivery Needs
                </label>
                <textarea
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  className="p-4 bg-slate-50 border-2 border-slate-200 focus:border-[#001f5b] focus:bg-white outline-none transition-all resize-none"
                  placeholder="Tell us about your weekly volume, location, or specific delivery requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#e60000] hover:bg-[#c40000] text-white font-bold text-xl py-5 transition-colors flex justify-center items-center gap-2 group"
              >
                Submit Inquiry{" "}
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ----------------- FOOTER ----------------- */}
      <footer className="bg-[#001133] text-slate-400 py-8 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm font-bold uppercase tracking-widest gap-4">
          <div className="flex items-center gap-2">
            <Anchor size={16} />
            <p>
              © {new Date().getFullYear()} North Rip Trading. All Rights
              Reserved.
            </p>
          </div>
          <p className="text-[#e60000]">Quality Wholesale Seafood Since 1996</p>
        </div>
      </footer>
    </div>
  );
}
