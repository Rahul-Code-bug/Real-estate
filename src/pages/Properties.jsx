
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, MapPin, ArrowUpRight, BedDouble, Bath, Move } from "lucide-react";

const properties = [
  {
    id: 1,
    name: "The Grand Residence",
    location: "South Delhi, India",
    price: "₹4.85 Cr",
    type: "Villa",
    beds: 4,
    baths: 4,
    area: "3,200 sq.ft",
    image: "/images/property-1.jpg",
    status: "For Sale",
  },
  {
    id: 2,
    name: "Azure Heights",
    location: "Mumbai, India",
    price: "₹2.75 Cr",
    type: "Apartment",
    beds: 3,
    baths: 3,
    area: "2,100 sq.ft",
    image: "/images/property-2.jpg",
    status: "For Sale",
  },
  {
    id: 3,
    name: "The Modern Estate",
    location: "Bangalore, India",
    price: "₹3.60 Cr",
    type: "Villa",
    beds: 5,
    baths: 4,
    area: "4,000 sq.ft",
    image: "/images/property-3.jpg",
    status: "For Sale",
  },
  {
    id: 4,
    name: "Skyline Penthouse",
    location: "Gurgaon, India",
    price: "₹5.20 Cr",
    type: "Penthouse",
    beds: 4,
    baths: 5,
    area: "3,500 sq.ft",
    image: "/images/property-4.jpg",
    status: "For Sale",
  },
  {
    id: 5,
    name: "Serene Living",
    location: "Pune, India",
    price: "₹1.95 Cr",
    type: "Apartment",
    beds: 3,
    baths: 2,
    area: "1,850 sq.ft",
    image: "/images/property-5.jpg",
    status: "For Sale",
  },
  {
    id: 6,
    name: "The Royal Villa",
    location: "Jaipur, India",
    price: "₹3.25 Cr",
    type: "Villa",
    beds: 5,
    baths: 5,
    area: "4,500 sq.ft",
    image: "/images/property-6.jpg",
    status: "For Sale",
  },
];

export default function Properties() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const filteredProperties = useMemo(() => {
    let result = properties.filter((property) => {
      const matchesSearch =
        property.name.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || property.type === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "name") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [search, category, sort]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#17252B]">

      {/* HERO */}
      <section className="relative flex min-h-[430px] items-center overflow-hidden bg-[#17252B] px-[7%] py-32">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/property-9.jpg"
            alt="Luxury property architecture"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#17252B] via-[#17252B]/90 to-transparent" />

        <div className="relative z-10 max-w-3xl">
          <p className="mb-5 text-xs tracking-[5px] text-[#B69A70]">
            DISCOVER EXCEPTIONAL LIVING
          </p>

          <h1 className="text-5xl font-light leading-tight text-[#FAF9F6] md:text-7xl">
            Find Your
            <span className="block font-serif italic text-[#B69A70]">
              Perfect Property.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#E8E1D5]/70">
            Explore an exclusive collection of extraordinary homes
            designed for those who appreciate exceptional living.
          </p>
        </div>
      </section>

      {/* PROPERTY SECTION */}
      <section className="px-[6%] py-20 md:py-15">

        {/* HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs tracking-[4px] text-[#B69A70]">
              OUR COLLECTION
            </p>

            <h2 className="text-4xl font-light md:text-5xl">
              Explore Properties
            </h2>

            <p className="mt-3 text-sm text-[#17252B]/55">
              Discover spaces that inspire extraordinary living.
            </p>
          </div>

          <p className="text-sm text-[#17252B]/60">
            Showing{" "}
            <span className="font-semibold text-[#B69A70]">
              {filteredProperties.length}
            </span>{" "}
            Properties
          </p>
        </div>

        {/* FILTER BAR */}
        <div className="mb-12 grid gap-4 border border-[#17252B]/10 bg-white p-4 md:grid-cols-[1fr_190px_190px] md:p-5">

          <div className="flex items-center gap-3 border-b border-[#17252B]/10 px-3 py-3 md:border-b-0 md:border-r">
            <Search size={19} className="text-[#B69A70]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search property or location..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#17252B]/40"
            />
          </div>

          <div className="flex items-center gap-3 border-b border-[#17252B]/10 px-3 py-3 md:border-b-0 md:border-r">
            <SlidersHorizontal size={18} className="text-[#B69A70]" />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="Penthouse">Penthouse</option>
            </select>
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent px-3 py-3 text-sm outline-none"
          >
            <option value="default">Default Sorting</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        {/* PROPERTY GRID */}
        {filteredProperties.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">

            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="group overflow-hidden border border-[#17252B]/10 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* IMAGE */}
                <div className="relative h-[270px] overflow-hidden bg-[#E8E1D5]">

                  <img
                    src={property.image}
                    alt={property.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <span className="absolute left-5 top-5 bg-[#17252B] px-4 py-2 text-[10px] tracking-[2px] text-white">
                    {property.status}
                  </span>

                  <span className="absolute bottom-5 right-5 bg-[#B69A70] px-4 py-2 text-sm font-semibold text-[#17252B]">
                    {property.price}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <div className="mb-3 flex items-center gap-2 text-xs text-[#B69A70]">
                    <MapPin size={14} />
                    {property.location}
                  </div>

                  <h3 className="mb-5 text-xl font-medium">
                    {property.name}
                  </h3>

                  <div className="flex flex-wrap gap-4 border-y border-[#17252B]/10 py-4 text-xs text-[#17252B]/60">

                    <span className="flex items-center gap-2">
                      <BedDouble size={16} />
                      {property.beds} Beds
                    </span>

                    <span className="flex items-center gap-2">
                      <Bath size={16} />
                      {property.baths} Baths
                    </span>

                    <span className="flex items-center gap-2">
                      <Move size={16} />
                      {property.area}
                    </span>

                  </div>

                  <Link
                    to={`/properties/${property.id}`}
                    className="group/link mt-6 flex items-center justify-between text-xs font-semibold tracking-[2px] text-[#17252B] transition-colors hover:text-[#B69A70]"
                  >
                    VIEW DETAILS

                    <ArrowUpRight
                      size={19}
                      className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                    />
                  </Link>

                </div>
              </article>
            ))}

          </div>
        ) : (
          <div className="py-20 text-center">
            <h3 className="text-2xl font-light">
              No Properties Found
            </h3>

            <p className="mt-3 text-sm text-[#17252B]/50">
              Try another search or category.
            </p>
          </div>
        )}

      </section>
    </div>
  );
}
