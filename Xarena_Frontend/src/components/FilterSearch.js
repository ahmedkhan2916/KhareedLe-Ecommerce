import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, SlidersHorizontal, Smartphone } from "lucide-react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import HeaderChange from "./HeaderChange";
import { fetchProducts } from "../store/dataSlice";

const emptyFilters = { name: "", min: "", max: "" };
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

const inputClass = "mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-950 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-200";
const buttonClass = "inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600";

function isPhone(product) {
  const category = String(product?.category ?? "").trim();
  return /^(?:smart[\s-]*phones?|mobiles?|mobile[\s-]+phones?|phones?)$/i.test(category);
}

function getPrice(phone) {
  return phone.price == null || phone.price === "" ? NaN : Number(phone.price);
}

function PhoneCard({ phone }) {
  const [imageFailed, setImageFailed] = useState(false);
  const price = getPrice(phone);

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-orange-50 via-white to-slate-100 p-5 sm:p-7">
        {phone.product_image && !imageFailed ? (
          <img
            src={phone.product_image}
            alt={phone.product_name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full max-h-52 w-full min-w-0 object-contain motion-safe:transition-transform motion-safe:group-hover:scale-105"
          />
        ) : (
          <Smartphone aria-hidden="true" className="h-12 w-12 text-slate-400" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h2 className="break-words text-base font-semibold text-slate-950 sm:text-lg">{phone.product_name}</h2>
        <p className="text-sm font-semibold text-orange-800 sm:text-base">
          {Number.isFinite(price) ? currency.format(price) : "Price unavailable"}
        </p>
        {phone._id && (
          <Link
            to={`/product/${phone._id}`}
            aria-label={`View ${phone.product_name}`}
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-2 text-sm font-semibold text-slate-700 hover:text-orange-800"
          >
            View phone <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function FilterSearch() {
  const dispatch = useDispatch();
  const filterToggle = useRef(null);
  const [catalog, setCatalog] = useState({ status: "loading", phones: [] });
  const [attempt, setAttempt] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draft, setDraft] = useState(emptyFilters);
  const [filters, setFilters] = useState(emptyFilters);
  const [rangeError, setRangeError] = useState(false);

  useEffect(() => {
    let active = true;

    dispatch(fetchProducts())
      .unwrap()
      .then((products) => {
        if (!Array.isArray(products)) throw new Error("Unexpected product catalog response");
        if (active) setCatalog({ status: "ready", phones: products.filter(isPhone) });
      })
      .catch(() => {
        if (active) setCatalog({ status: "error", phones: [] });
      });

    return () => {
      active = false;
    };
  }, [dispatch, attempt]);

  const hasPriceFilter = filters.min !== "" || filters.max !== "";
  const hasFilters = Boolean(filters.name) || hasPriceFilter;
  const query = filters.name.toLowerCase();
  const visiblePhones = catalog.phones.filter((phone) => {
    const matchesName = String(phone.product_name ?? "").toLowerCase().includes(query);
    if (!matchesName || !hasPriceFilter) return matchesName;

    const price = getPrice(phone);
    return Number.isFinite(price)
      && (filters.min === "" || price >= Number(filters.min))
      && (filters.max === "" || price <= Number(filters.max));
  });

  const updateDraft = (event) => {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setRangeError(false);
  };

  const applyFilters = (event) => {
    event.preventDefault();
    if (draft.min !== "" && draft.max !== "" && Number(draft.min) > Number(draft.max)) {
      setRangeError(true);
      return;
    }

    setFilters({ ...draft, name: draft.name.trim() });
    setFiltersOpen(false);
    filterToggle.current?.focus();
  };

  const clearFilters = () => {
    setDraft(emptyFilters);
    setFilters(emptyFilters);
    setRangeError(false);
  };

  return (
    <>
      <HeaderChange />
      <main className="min-h-screen bg-gradient-to-b from-orange-50 via-[#fffaf5] to-slate-50 px-4 pb-16 pt-24 text-slate-950 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <header className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.42),transparent_65%)]" />
            <div className="relative">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Shop smartphones</h1>
              <p className="mt-3 text-sm text-slate-200 sm:text-base">Browse the full collection or narrow it down by name and budget.</p>
            </div>
          </header>

          <div className="mb-4 mt-8 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm font-semibold text-slate-700">
              {catalog.status === "loading" && "Loading phones…"}
              {catalog.status === "ready" && (
                <>{visiblePhones.length} {visiblePhones.length === 1 ? "phone" : "phones"}{hasFilters && ` of ${catalog.phones.length}`}</>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="text-sm font-semibold text-orange-800 hover:underline">
                  Clear filters
                </button>
              )}
              <button
                ref={filterToggle}
                type="button"
                className={buttonClass}
                aria-expanded={filtersOpen}
                aria-controls="phone-filters"
                onClick={() => setFiltersOpen((open) => !open)}
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                {filtersOpen ? "Hide filters" : "Filters"}
              </button>
            </div>
          </div>

          <div id="phone-filters" hidden={!filtersOpen}>
            <form onSubmit={applyFilters} className="mb-6 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-end">
                <label className="text-sm font-semibold sm:col-span-2 lg:col-span-1">
                  Phone name
                  <input name="name" type="search" value={draft.name} onChange={updateDraft} placeholder="e.g. Galaxy" className={inputClass} />
                </label>
                <label className="text-sm font-semibold">
                  Min price (₹)
                  <input name="min" type="number" min="0" step="0.01" value={draft.min} onChange={updateDraft} placeholder="0" className={inputClass} />
                </label>
                <label className="text-sm font-semibold">
                  Max price (₹)
                  <input name="max" type="number" min="0" step="0.01" value={draft.max} onChange={updateDraft} placeholder="Any price" className={inputClass} aria-invalid={rangeError} aria-describedby={rangeError ? "phone-price-error" : undefined} />
                </label>
                <button type="submit" className={`${buttonClass} min-h-[42px] sm:justify-self-start`}>Apply filters</button>
              </div>
              {rangeError && <p id="phone-price-error" role="alert" className="mt-3 text-sm text-red-700">Max price must be at least the min price.</p>}
            </form>
          </div>

          {catalog.status === "error" && (
            <div className="rounded-3xl border border-orange-100 bg-white p-8 text-center">
              <p role="alert" className="mb-4 text-slate-700">Couldn’t load the phone catalog.</p>
              <button type="button" className={buttonClass} onClick={() => {
                setCatalog({ status: "loading", phones: [] });
                setAttempt((current) => current + 1);
              }}>Try again</button>
            </div>
          )}
          {catalog.status === "ready" && (visiblePhones.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visiblePhones.map((phone) => <PhoneCard key={phone._id ?? phone.product_name} phone={phone} />)}
            </div>
          ) : (
            <p className="rounded-3xl border border-orange-100 bg-white p-8 text-center text-slate-700">
              {hasFilters ? "No phones match your filters." : "No phones are available right now."}
            </p>
          ))}
        </div>
      </main>
    </>
  );
}
