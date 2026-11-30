"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";

const emptyForm = { name: "", email: "", message: "" };

const inputStyle =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none";

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // There is no backend yet, so the message is not sent anywhere.
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-lg border border-gray-200 p-6"
    >
      <section>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className={inputStyle}
        />
      </section>

      <section>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className={inputStyle}
        />
      </section>

      <section>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          className={inputStyle}
        />
      </section>

      {sent && (
        <p role="status" className="text-sm text-green-600">
          Thank you! Your message has been received.
        </p>
      )}

      <button
        type="submit"
        className="h-10 cursor-pointer rounded-lg bg-sky-600 px-6 text-sm font-medium text-white transition hover:bg-sky-700"
      >
        Send message
      </button>
    </form>
  );
}
