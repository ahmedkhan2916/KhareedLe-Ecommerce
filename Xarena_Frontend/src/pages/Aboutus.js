import React from "react";
import businessSuite from "../assets/images/businesssuite.png";
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  BadgeCheck,
  ArrowRight,
  Target,
  Lightbulb,
  Code2,
  Store,
  CheckCircle2,
  Mail,
  MapPin,
  UserRound,
} from "lucide-react";

const About = () => {
  const commitments = [
    {
      icon: BadgeCheck,
      title: "Genuine Products",
      description:
        "We work with wholesalers and manufacturers and aim to provide products that match their descriptions and customer expectations.",
    },
    {
      icon: Truck,
      title: "Reliable Delivery",
      description:
        "We focus on responsible order processing, clear delivery information and dependable fulfillment.",
    },
    {
      icon: RotateCcw,
      title: "Easy Returns",
      description:
        "We aim to make returns and refunds simple, transparent and easy to understand.",
    },
    {
      icon: Headphones,
      title: "Responsive Support",
      description:
        "Have a question about your order? Our goal is to provide responsive and helpful customer support.",
    },
    {
      icon: ShieldCheck,
      title: "Quality First",
      description:
        "We continuously work to improve product selection, supplier relationships and quality checks.",
    },
  ];

  const journey = [
    {
      number: "01",
      title: "The Idea",
      description:
        "XARENA started with a simple idea: online shopping should be more transparent, reliable and trustworthy.",
    },
    {
      number: "02",
      title: "Learning Ecommerce",
      description:
        "We began learning the real-world challenges of sourcing, selling, fulfillment, returns and customer experience.",
    },
    {
      number: "03",
      title: "Building Technology",
      description:
        "As developers and entrepreneurs, we started building our own technology instead of relying only on existing solutions.",
    },
    {
      number: "04",
      title: "Building the Future",
      description:
        "Our long-term goal is to contribute technology that makes commerce more verifiable and resistant to fraud.",
    },
  ];

  return (
    <main className="bg-white text-slate-900">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden bg-slate-950">
        {/* Background glow */}
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Built in Delhi, India · Founded 2025
            </div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Building a more
              <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                reliable way to shop online.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              XARENA Mart is a consumer commerce brand built around a simple
              belief: online shopping should feel transparent, dependable and
              trustworthy — from discovery to delivery.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="/shop"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                Explore Products
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#our-story"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Our Story
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          TRUST BAR
      ===================================================== */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
          <div className="px-6 py-7 text-center">
            <p className="text-2xl font-bold text-slate-950">2025</p>
            <p className="mt-1 text-sm text-slate-500">Founded</p>
          </div>

          <div className="px-6 py-7 text-center">
            <p className="text-2xl font-bold text-slate-950">Delhi</p>
            <p className="mt-1 text-sm text-slate-500">India Based</p>
          </div>

          <div className="px-6 py-7 text-center">
            <p className="text-2xl font-bold text-slate-950">100%</p>
            <p className="mt-1 text-sm text-slate-500">Founder Led</p>
          </div>

          <div className="px-6 py-7 text-center">
            <p className="text-2xl font-bold text-slate-950">Growing</p>
            <p className="mt-1 text-sm text-slate-500">Step by Step</p>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHO WE ARE
      ===================================================== */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              More than an online store.
            </h2>

            <div className="mt-7 space-y-5 text-lg leading-8 text-slate-600">
              <p>
                XARENA Mart is a consumer commerce brand operated by{" "}
                <strong className="font-semibold text-slate-900">
                  Grande Empresa
                </strong>
                , a Delhi-based business founded in 2025.
              </p>

              <p>
                We currently bring together carefully selected products across
                home décor, kitchen and household essentials, electronics,
                lifestyle products and other everyday categories.
              </p>

              <p>
                Our products are sourced from wholesalers and manufacturers,
                while we continuously work on improving product selection,
                quality checks, fulfillment and the overall customer
                experience.
              </p>
            </div>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="rounded-3xl bg-slate-950 p-8 shadow-2xl sm:p-10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                <Store size={28} />
              </div>

              <h3 className="mt-7 text-2xl font-semibold text-white">
                Our philosophy
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                We believe a successful ecommerce business is built through
                thousands of small moments of trust — accurate products,
                transparent information, reliable fulfillment and responsive
                support.
              </p>

              <div className="mt-8 border-t border-white/10 pt-7">
                <p className="text-sm uppercase tracking-widest text-slate-500">
                  Our principle
                </p>

                <p className="mt-3 text-xl font-medium text-white">
                  "Trust is earned through experience, not claimed through
                  words."
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          OUR JOURNEY
      ===================================================== */}
      <section
        id="our-story"
        className="border-y border-slate-200 bg-slate-50"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Our Journey
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              From zero to an idea worth building.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              XARENA started from the ground up. The journey has been about
              learning ecommerce, understanding real customer problems,
              building technology and continuously improving through
              experience.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {journey.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm font-bold tracking-widest text-indigo-600">
                    {item.number}
                  </span>

                  <ArrowRight
                    size={20}
                    className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-500"
                  />
                </div>

                <h3 className="mt-8 text-xl font-semibold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =====================================================
          COMMITMENTS
      ===================================================== */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
            Our Commitment
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            What you can expect from us.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            We don't believe trust comes from badges and slogans. It comes
            from consistently doing the fundamentals well.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon size={23} />
                </div>

                <h3 className="mt-6 text-lg font-semibold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          XAR TECHNOLOGY / R&D
      ===================================================== */}
      <section className="overflow-hidden bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-300">
                <Code2 size={16} />
                Research & Development
              </div>

              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Building the next layer of trust in commerce.
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-400">
                Our journey doesn't stop at selling products. Alongside our
                commerce operations, we are researching and developing
                technology focused on product identity, verification and
                protection against different forms of ecommerce fraud.
              </p>

              <p className="mt-5 text-lg leading-8 text-slate-400">
                The technology is currently under research and development.
                We believe in testing and validating it carefully before
                bringing it into everyday customer experiences.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm font-medium text-emerald-400">
                <CheckCircle2 size={18} />
                Built carefully. Tested continuously. Released responsibly.
              </div>
            </div>

            {/* R&D visual */}
            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-3xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur">

                <div className="grid grid-cols-2 gap-4">

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <Target className="text-cyan-300" size={24} />
                    <p className="mt-5 font-semibold text-white">
                      Product Identity
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Exploring better ways to associate products with
                      verifiable identities.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <ShieldCheck className="text-indigo-300" size={24} />
                    <p className="mt-5 font-semibold text-white">
                      Verification
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Researching technologies that can strengthen product
                      verification.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <Lightbulb className="text-purple-300" size={24} />
                    <p className="mt-5 font-semibold text-white">
                      Innovation
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Developing ideas from real ecommerce problems.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <Code2 className="text-emerald-300" size={24} />
                    <p className="mt-5 font-semibold text-white">
                      Technology
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Building proprietary technology from the ground up.
                    </p>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          FOUNDER
      ===================================================== */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

          {/* Founder image */}
          <div className="mx-auto w-full max-w-md">

            {/* Replace this div with your actual image */}
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100">

              {/* <div className="flex h-full flex-col items-center justify-center text-slate-400"> */}
                {/* <UserRound size={64} strokeWidth={1.2} /> */}

                {/* <p className="mt-4 text-sm">
                  Founder Photo
                </p> */}
              {/* </div> */}
              <img src={businessSuite}>
              </img>

            </div>
          </div>

          {/* Founder content */}
          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Meet the Founder
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Built from an idea.
              <span className="block text-slate-400">
                Driven by a bigger vision.
              </span>
            </h2>

            <h3 className="mt-8 text-xl font-semibold text-slate-950">
              Ahmed
            </h3>

            <p className="mt-1 text-sm font-medium text-indigo-600">
              Founder, XARENA
            </p>

            <div className="mt-7 space-y-5 text-lg leading-8 text-slate-600">
              <p>
                XARENA was started from the ground up with a combination of
                entrepreneurship and technology.
              </p>

              <p>
                From learning how online businesses operate and working with
                manufacturers and wholesalers to building the technology
                behind the platform, the journey has been about learning by
                doing.
              </p>

              <p>
                The goal is not simply to create another online store. The
                larger ambition is to build a business that can contribute
                something meaningful to the future of ecommerce.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border-l-4 border-indigo-500 bg-indigo-50 p-6">
              <p className="text-lg font-medium leading-8 text-slate-800">
                "Started from an idea. Built through learning. Driven by a
                vision for better commerce."
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          BUSINESS INFORMATION
      ===================================================== */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <MapPin className="text-indigo-600" size={23} />

              <p className="mt-5 text-sm text-slate-500">
                Business Location
              </p>

              <p className="mt-2 font-semibold text-slate-950">
                Delhi, India
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <Mail className="text-indigo-600" size={23} />

              <p className="mt-5 text-sm text-slate-500">
                Customer Support
              </p>

              <a
                href="mailto:xarena_mart@gmail.com"
                className="mt-2 block font-semibold text-slate-950 hover:text-indigo-600"
              >
                xarena_mart@gmail.com
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <BadgeCheck className="text-indigo-600" size={23} />

              <p className="mt-5 text-sm text-slate-500">
                Legal Business Name
              </p>

              <p className="mt-2 font-semibold text-slate-950">
                Grande Empresa
              </p>

              <p className="mt-2 text-sm text-slate-500">
                GSTIN: 07BMLPH3072BZD1
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-8">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
            Welcome to XARENA
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            We're building it one step at a time.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Every customer, every order and every piece of feedback helps us
            build a better commerce experience.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

            <a
              href="/users/filter"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-7 py-3.5 font-semibold text-white transition hover:bg-slate-800"
            >
              Shop XARENA
              <ArrowRight size={18} />
            </a>

            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-7 py-3.5 font-semibold text-slate-900 transition hover:bg-slate-50"
            >
              Contact Us
            </a>

          </div>

        </div>
      </section>

    </main>
  );
};

export default About;