
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Move,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Car,
  Trees,
  Waves,
  ShieldCheck,
  Dumbbell,
  Wifi,
} from "lucide-react";

const properties = [
  {
    id: 1,
    name: "The Grand Residence",
    location: "South Delhi, India",
    price: "₹4.85 Cr",
    type: "Luxury Villa",
    beds: 4,
    baths: 4,
    area: "3,200 sq.ft",
    image: "/images/property-1.jpg",
    description:
      "Experience exceptional living in this thoughtfully designed luxury residence. Featuring elegant interiors, spacious living areas and premium finishes, this property offers a refined lifestyle with comfort and privacy.",
  },
  {
    id: 2,
    name: "Azure Heights",
    location: "Mumbai, India",
    price: "₹2.75 Cr",
    type: "Luxury Apartment",
    beds: 3,
    baths: 3,
    area: "2,100 sq.ft",
    image: "/images/property-2.jpg",
    description:
      "Discover sophisticated apartment living with contemporary architecture, beautiful interiors and thoughtfully planned spaces.",
  },
  {
    id: 3,
    name: "The Modern Estate",
    location: "Bangalore, India",
    price: "₹3.60 Cr",
    type: "Modern Villa",
    beds: 5,
    baths: 4,
    area: "4,000 sq.ft",
    image: "/images/property-3.jpg",
    description:
      "A modern residential retreat combining architectural elegance with spacious interiors and a comfortable living environment.",
  },
  {
    id: 4,
    name: "Skyline Penthouse",
    location: "Gurgaon, India",
    price: "₹5.20 Cr",
    type: "Luxury Penthouse",
    beds: 4,
    baths: 5,
    area: "3,500 sq.ft",
    image: "/images/property-4.jpg",
    description:
      "An exclusive penthouse experience featuring refined interiors, generous spaces and contemporary architectural design.",
  },
  {
    id: 5,
    name: "Serene Living",
    location: "Pune, India",
    price: "₹1.95 Cr",
    type: "Luxury Apartment",
    beds: 3,
    baths: 2,
    area: "1,850 sq.ft",
    image: "/images/property-5.jpg",
    description:
      "A thoughtfully planned home offering a balance of comfort, functionality and contemporary aesthetics.",
  },
  {
    id: 6,
    name: "The Royal Villa",
    location: "Jaipur, India",
    price: "₹3.25 Cr",
    type: "Royal Villa",
    beds: 5,
    baths: 5,
    area: "4,500 sq.ft",
    image: "/images/property-6.jpg",
    description:
      "A spacious villa with elegant architectural details, premium living spaces and a distinctive residential character.",
  },
];

const amenities = [
  { icon: Car, name: "Private Parking" },
  { icon: Trees, name: "Garden Area" },
  { icon: Waves, name: "Swimming Pool" },
  { icon: ShieldCheck, name: "24/7 Security" },
  { icon: Dumbbell, name: "Fitness Center" },
  { icon: Wifi, name: "High-Speed Internet" },
];

export default function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF9F6] px-5 text-center">
        <h1 className="text-4xl font-serif text-[#17252B]">
          Property Not Found
        </h1>

        <p className="mt-4 text-sm text-[#17252B]/60">
          The property you are looking for is unavailable.
        </p>

        <Link
          to="/properties"
          className="mt-7 bg-[#B69A70] px-7 py-3 text-sm font-semibold text-[#17252B]"
        >
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#FAF9F6] text-[#17252B]">

      {/* PAGE HEADER */}
      <section className="bg-[#17252B] px-[6%] pb-12 pt-36 text-[#FAF9F6] md:pb-16">

        <Link
          to="/properties"
          className="mb-10 inline-flex items-center gap-2 text-xs tracking-widest text-[#B69A70] transition-colors hover:text-white"
        >
          <ArrowLeft size={16} />
          BACK TO PROPERTIES
        </Link>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-xs tracking-[4px] text-[#B69A70]">
              {property.type.toUpperCase()}
            </p>

            <h1 className="font-serif text-4xl font-light md:text-6xl">
              {property.name}
            </h1>

            <p className="mt-5 flex items-center gap-2 text-sm text-white/60">
              <MapPin size={17} className="text-[#B69A70]" />
              {property.location}
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs tracking-widest text-white/50">
              PROPERTY PRICE
            </p>

            <h2 className="font-serif text-3xl text-[#B69A70] md:text-4xl">
              {property.price}
            </h2>
          </div>

        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="px-[5%] py-10 md:py-16">

        <div className="grid h-auto gap-4 md:h-[520px] md:grid-cols-[1.7fr_1fr]">

          <div className="group relative min-h-[300px] overflow-hidden bg-[#E8E1D5] md:h-full">

            <img
              src={property.image}
              alt={property.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute bottom-5 left-5 bg-[#17252B]/90 px-5 py-3 text-xs tracking-widest text-white">
              PROPERTY GALLERY
            </div>

          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-1">

            <div className="group relative min-h-[170px] overflow-hidden bg-[#E8E1D5] md:min-h-0">
              <img
                src={property.image}
                alt={`${property.name} interior`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="group relative min-h-[170px] overflow-hidden bg-[#E8E1D5] md:min-h-0">
              <img
                src={property.image}
                alt={`${property.name} architecture`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-[#17252B]/30">
                <span className="border border-white/70 px-5 py-3 text-xs tracking-widest text-white">
                  VIEW PROPERTY
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* PROPERTY INFORMATION */}
      <section className="px-[6%] pb-20 md:pb-28">

        <div className="grid gap-14 lg:grid-cols-[1.6fr_0.8fr]">

          {/* LEFT CONTENT */}
          <div>

            <p className="mb-4 text-xs tracking-[4px] text-[#B69A70]">
              PROPERTY OVERVIEW
            </p>

            <h2 className="max-w-2xl font-serif text-3xl font-light leading-tight md:text-5xl">
              A place where exceptional living begins.
            </h2>

            <p className="mt-7 max-w-3xl text-sm leading-8 text-[#17252B]/65">
              {property.description}
            </p>

            {/* PROPERTY FEATURES */}
            <div className="mt-12 grid grid-cols-2 gap-4 border-y border-[#17252B]/10 py-8 md:grid-cols-3">

              <div>
                <BedDouble className="mb-3 text-[#B69A70]" size={23} />
                <p className="text-xl font-medium">{property.beds}</p>
                <p className="mt-1 text-xs text-[#17252B]/50">Bedrooms</p>
              </div>

              <div>
                <Bath className="mb-3 text-[#B69A70]" size={23} />
                <p className="text-xl font-medium">{property.baths}</p>
                <p className="mt-1 text-xs text-[#17252B]/50">Bathrooms</p>
              </div>

              <div>
                <Move className="mb-3 text-[#B69A70]" size={23} />
                <p className="text-xl font-medium">{property.area}</p>
                <p className="mt-1 text-xs text-[#17252B]/50">Total Area</p>
              </div>

            </div>

            {/* AMENITIES */}
            <div className="mt-14">

              <p className="mb-4 text-xs tracking-[4px] text-[#B69A70]">
                PREMIUM FEATURES
              </p>

              <h2 className="font-serif text-3xl">
                Property Amenities
              </h2>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3">

                {amenities.map((amenity) => {
                  const Icon = amenity.icon;

                  return (
                    <div
                      key={amenity.name}
                      className="flex items-center gap-3"
                    >
                      <Icon
                        size={20}
                        className="shrink-0 text-[#B69A70]"
                      />

                      <span className="text-xs text-[#17252B]/70">
                        {amenity.name}
                      </span>
                    </div>
                  );
                })}

              </div>
            </div>

          </div>

          {/* RIGHT INQUIRY CARD */}
          <aside className="h-fit border border-[#B69A70]/40 bg-white p-7 md:p-9">

            <p className="text-xs tracking-[3px] text-[#B69A70]">
              INTERESTED IN THIS PROPERTY?
            </p>

            <h3 className="mt-5 font-serif text-3xl">
              Make It Yours.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#17252B]/60">
              Connect with our team to learn more about this exclusive property.
            </p>

            <div className="my-8 border-t border-[#17252B]/10" />

            <p className="text-xs text-[#17252B]/50">
              PROPERTY PRICE
            </p>

            <p className="mt-2 text-3xl font-semibold text-[#B69A70]">
              {property.price}
            </p>

            <Link
              to="/contact"
              className="group mt-8 flex w-full items-center justify-between bg-[#17252B] px-6 py-5 text-sm font-semibold tracking-widest text-white transition-colors hover:bg-[#B69A70] hover:text-[#17252B]"
            >
              SEND AN INQUIRY

              <ArrowUpRight
                size={20}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <div className="mt-6 flex items-center gap-2 text-xs text-[#17252B]/50">
              <CheckCircle2 size={16} className="text-[#B69A70]" />
              Personalized property assistance
            </div>

          </aside>

        </div>
      </section>

    </div>
  );
}
