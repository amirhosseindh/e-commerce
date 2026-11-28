import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-8">
      <Breadcrumb items={[{ label: "Contact us" }]} />
      <h1 className="text-3xl font-bold">Contact us</h1>
      <p className="mt-3 text-gray-600">
        Questions, feedback or need help with an order? Send us a message.
      </p>

      <section className="mt-8 grid gap-8 md:grid-cols-[1fr_16rem]">
        <ContactForm />

        <aside className="h-fit space-y-4 rounded-lg border border-gray-200 p-6 text-sm">
          <section>
            <h2 className="font-semibold text-sky-700">Email</h2>
            <p className="mt-1 text-gray-600">support@example.com</p>
          </section>

          <section>
            <h2 className="font-semibold text-sky-700">Working hours</h2>
            <p className="mt-1 text-gray-600">Saturday – Wednesday</p>
            <p className="text-gray-600">9:00 – 18:00</p>
          </section>
        </aside>
      </section>
    </section>
  );
}
