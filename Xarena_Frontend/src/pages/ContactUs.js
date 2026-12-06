import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Package,
  RefreshCcw,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderNumber: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect this with your backend/API later
    console.log("Contact Form:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      orderNumber: "",
      subject: "",
      message: "",
    });
  };

  const quickHelp = [
    {
      icon: Package,
      title: "Order Support",
      description: "Questions about an existing order, delivery or tracking?",
    },
    {
      icon: RefreshCcw,
      title: "Returns & Refunds",
      description: "Need help with a return, replacement or refund?",
    },
    {
      icon: HelpCircle,
      title: "General Questions",
      description: "Have a question about a product or XARENA Mart?",
    },
  ];

  return (
    <main className="bg-white text-slate-900">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="bg-black">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              <MessageCircle size={16} />
              We're here to help
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Contact
              <span className="text-green-500"> XARENA.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
              Have a question about your order, a product, delivery or
              anything else? Send us a message and our support team will get
              back to you.
            </p>

          </div>

        </div>
      </section>

      {/* =====================================================
          QUICK HELP
      ===================================================== */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

          <div className="grid gap-4 md:grid-cols-3">

            {quickHelp.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================================
          MAIN CONTACT AREA
      ===================================================== */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* =================================================
              CONTACT INFORMATION
          ================================================= */}
          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Get in Touch
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              We're happy to hear from you.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Whether you need help with an order or simply want to know more
              about XARENA, you can reach us using any of the options below.
            </p>

            {/* Email */}
            <div className="mt-10 flex gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Mail size={21} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Email Support
                </p>

                <a
                  href="mailto:xarena_mart@gmail.com"
                  className="mt-1 block font-semibold text-slate-950 transition hover:text-indigo-600"
                >
                  xarena_mart@gmail.com
                </a>

                <p className="mt-1 text-sm text-slate-500">
                  Best for order and product questions
                </p>
              </div>

            </div>

            {/* Phone */}
            <div className="mt-7 flex gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Phone size={21} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Phone Support
                </p>

                <p className="mt-1 font-semibold text-slate-950">
                  Add your support number
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Available during business hours
                </p>
              </div>

            </div>

            {/* Location */}
            <div className="mt-7 flex gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <MapPin size={21} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Business Location
                </p>

                <p className="mt-1 font-semibold text-slate-950">
                  Delhi, India
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  XARENA Mart · Operated by Grande Empresa
                </p>
              </div>

            </div>

            {/* Hours */}
            <div className="mt-7 flex gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Clock size={21} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Support Hours
                </p>

                <p className="mt-1 font-semibold text-slate-950">
                  Monday – Saturday
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  10:00 AM – 7:00 PM IST
                </p>
              </div>

            </div>

            {/* Trust message */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">

              <div className="flex gap-3">

                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <div>
                  <p className="font-semibold text-slate-950">
                    Our commitment
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    We aim to respond to customer enquiries as quickly as
                    possible and provide clear, honest information.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              CONTACT FORM
          ================================================= */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

            {!submitted ? (
              <>
                <div>
                  <h2 className="text-2xl font-semibold text-slate-950">
                    Send us a message
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Fill out the form below and we'll get back to you.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >

                  {/* Name + Email */}
                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-slate-700"
                      >
                        Your Name
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-slate-700"
                      >
                        Email Address
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                      />
                    </div>

                  </div>

                  {/* Order Number */}
                  <div>

                    <label
                      htmlFor="orderNumber"
                      className="text-sm font-medium text-slate-700"
                    >
                      Order Number
                      <span className="ml-1 text-slate-400">
                        (optional)
                      </span>
                    </label>

                    <input
                      id="orderNumber"
                      name="orderNumber"
                      type="text"
                      value={formData.orderNumber}
                      onChange={handleChange}
                      placeholder="Example: XR10283"
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                  {/* Subject */}
                  <div>

                    <label
                      htmlFor="subject"
                      className="text-sm font-medium text-slate-700"
                    >
                      Subject
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    >
                      <option value="">
                        Select a topic
                      </option>

                      <option value="Order Support">
                        Order Support
                      </option>

                      <option value="Delivery">
                        Delivery
                      </option>

                      <option value="Return / Refund">
                        Return / Refund
                      </option>

                      <option value="Product Question">
                        Product Question
                      </option>

                      <option value="Payment">
                        Payment
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>

                  </div>

                  {/* Message */}
                  <div>

                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-slate-700"
                    >
                      Message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className="mt-2 w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-600"
                  >
                    Send Message

                    <Send
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-xs leading-5 text-slate-400">
                    By submitting this form, you agree that we may use your
                    information to respond to your enquiry.
                  </p>

                </form>
              </>
            ) : (
              /* =============================================
                 SUCCESS STATE
              ============================================= */
              <div className="flex min-h-[520px] flex-col items-center justify-center text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={32} />
                </div>

                <h2 className="mt-6 text-2xl font-semibold text-slate-950">
                  Message received!
                </h2>

                <p className="mt-3 max-w-md leading-7 text-slate-600">
                  Thank you for contacting XARENA. We've received your
                  message and will get back to you as soon as possible.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
                >
                  Send another message
                  <ArrowRight size={16} />
                </button>

              </div>
            )}

          </div>

        </div>
      </section>

      {/* =====================================================
          BUSINESS INFORMATION
      ===================================================== */}
      <section className="border-t border-slate-200 bg-slate-50">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">

            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Business Information
                </p>

                <h2 className="mt-3 text-2xl font-semibold text-slate-950">
                  XARENA Mart
                </h2>

                <p className="mt-2 text-slate-500">
                  Operated by Grande Empresa · Delhi, India
                </p>
              </div>

              <div className="text-left md:text-right">

                <p className="text-sm text-slate-500">
                  GSTIN
                </p>

                <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                  07BMLPH3072BZD1
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default ContactUs;