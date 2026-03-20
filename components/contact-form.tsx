import { business } from "@/lib/site-data";

export function ContactForm() {
  return (
    <form
      action={business.formAction}
      method="POST"
      className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5">
        <input
          type="hidden"
          name="_subject"
          value="New enquiry from ADELOT Laundry website"
        />
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            placeholder="0802 000 0000"
          />
        </div>
        <div>
          <label
            htmlFor="service"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Service needed
          </label>
          <select
            id="service"
            name="service"
            required
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            <option value="dry-cleaning">Dry Cleaning</option>
            <option value="laundry-wash">Laundry & Wash</option>
            <option value="pressing">Expert Pressing & Ironing</option>
            <option value="shirt-specials">Shirt Specials</option>
            <option value="fabric-care">Fabric Care</option>
            <option value="bedding">Bedding & Household Items</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Extra details
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            placeholder="Tell us about the number of items, fabric type, or pickup plan."
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Send Enquiry
        </button>
        <p className="text-sm leading-6 text-slate-500">
          This form uses a placeholder Formspree endpoint. Replace{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-slate-700">
            your-form-id
          </code>{" "}
          with your live Formspree or EmailJS setup before launch.
        </p>
      </div>
    </form>
  );
}
