
import { useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Inquiry:", formData);
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#17252B]">

      {/* HERO */}
      <section className="relative flex min-h-[65vh] items-center overflow-hidden bg-[#17252B] px-[7%] py-36">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/images/property-3.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#17252B] via-[#17252B]/90 to-transparent" />

        <div className="relative z-10 max-w-3xl">
          <p className="mb-5 text-xs tracking-[5px] text-[#B69A70]">
            WE ARE HERE FOR YOU
          </p>

          <h1 className="text-5xl font-light leading-tight text-[#FAF9F6] md:text-7xl">
            Let's Start a
            <span className="block font-semibold text-[#B69A70]">
              Conversation.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-[#E8E1D5]/70 md:text-base">
            Whether you are looking for your dream home or a valuable
            investment, our team is ready to help you.
          </p>

          {/* <a
            href="#contact-form"
            className="mt-9 inline-flex items-center gap-4 bg-[#B69A70] px-7 py-4 text-sm font-semibold text-[#17252B] transition hover:bg-[#E8E1D5]"
          >
            GET IN TOUCH
            <ArrowUpRight size={18} />
          </a> */}
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="px-[7%] py-15">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

          <div className="border-b border-[#17252B]/10 pb-8 md:border-b-0 md:border-r md:pb-0">
            <MapPin className="mb-6 text-[#B69A70]" size={30} />
            <h3 className="mb-3 text-xl font-semibold">Our Location</h3>
            <p className="text-sm leading-7 text-gray-500">
              Add your office address here.
              <br />
              India
            </p>
          </div>

          <div className="border-b border-[#17252B]/10 pb-8 md:border-b-0 md:border-r md:pb-0 md:pl-8">
            <Phone className="mb-6 text-[#B69A70]" size={30} />
            <h3 className="mb-3 text-xl font-semibold">Call Us</h3>
            <p className="text-sm leading-7 text-gray-500">
              Add your contact number
              <br />
              Mon - Sat, 9 AM - 6 PM
            </p>
          </div>

          <div className="md:pl-8">
            <Mail className="mb-6 text-[#B69A70]" size={30} />
            <h3 className="mb-3 text-xl font-semibold">Email Us</h3>
            <p className="text-sm leading-7 text-gray-500">
              Add your business email
              <br />
              We will get back to you.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="bg-[#E8E1D5] px-[7%] py-15"
      >
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <p className="mb-5 text-xs tracking-[4px] text-[#B69A70]">
              CONTACT OUR TEAM
            </p>

            <h2 className="text-4xl font-light leading-tight md:text-5xl">
              Tell Us What
              <span className="block font-semibold">
                You're Looking For.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#17252B]/65">
              Share your requirements with us. Our team will help you
              explore the right property options.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <Clock className="text-[#B69A70]" size={25} />
              <div>
                <p className="font-semibold">Working Hours</p>
                <p className="mt-1 text-sm text-[#17252B]/60">
                  Monday - Saturday, 9:00 AM - 6:00 PM
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-[#FAF9F6] p-7 shadow-xl md:p-12"
          >
            {submitted && (
              <div className="mb-7 flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                <CheckCircle2 size={20} />
                Demo inquiry submitted successfully!
              </div>
            )}

            <div className="grid gap-7 md:grid-cols-2">

              <div>
                <label className="mb-3 block text-xs font-semibold tracking-wider">
                  YOUR NAME *
                </label>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full border-b border-[#17252B]/20 bg-transparent py-3 text-sm outline-none transition focus:border-[#B69A70]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold tracking-wider">
                  EMAIL ADDRESS *
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border-b border-[#17252B]/20 bg-transparent py-3 text-sm outline-none transition focus:border-[#B69A70]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold tracking-wider">
                  PHONE NUMBER
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border-b border-[#17252B]/20 bg-transparent py-3 text-sm outline-none transition focus:border-[#B69A70]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold tracking-wider">
                  SUBJECT
                </label>
                <input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Property inquiry"
                  className="w-full border-b border-[#17252B]/20 bg-transparent py-3 text-sm outline-none transition focus:border-[#B69A70]"
                />
              </div>

            </div>

            <div className="mt-9">
              <label className="mb-3 block text-xs font-semibold tracking-wider">
                YOUR MESSAGE *
              </label>
              <textarea
                required
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                className="w-full resize-none border-b border-[#17252B]/20 bg-transparent py-3 text-sm outline-none transition focus:border-[#B69A70]"
              />
            </div>

            <button
              type="submit"
              className="mt-9 flex items-center gap-4 bg-[#17252B] px-8 py-4 text-sm font-semibold text-[#FAF9F6] transition hover:bg-[#B69A70] hover:text-[#17252B]"
            >
              SEND MESSAGE
              <Send size={17} />
            </button>

            {/* <p className="mt-4 text-xs text-gray-400">
              This is currently a frontend demo form. Messages are not
              sent to a server yet.
            </p> */}
          </form>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#17252B] px-[7%] py-15 text-center">
        <p className="mb-5 text-xs tracking-[4px] text-[#B69A70]">
          PRIME ESTATES
        </p>

        <h2 className="text-4xl font-light text-[#FAF9F6] md:text-5xl">
          Your Next Chapter
          <span className="block font-semibold text-[#B69A70]">
            Starts Here.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#E8E1D5]/60">
          Discover spaces that match your lifestyle and aspirations.
        </p>
      </section>

    </div>
  );
};

export default Contact;
