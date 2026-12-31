import PageHeader from "@/components/common/PageHeader";
import ContactDetails from "./components/ContactDetails";
import ContactForm from "./components/ContactForm";

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact">
        Have an opportunity, an interesting project or something worth
        discussing? I'd love to hear from you. I'm open to conversations around
        software development, machine learning, professional opportunities and
        meaningful collaborations.
      </PageHeader>
      <div className="wrap grid gap-12 pb-16 lg:grid-cols-2">
        <ContactDetails />
        <section className="min-w-0" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="mb-6">
            Send a message.
          </h2>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
