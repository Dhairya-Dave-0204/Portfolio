import { profile } from "@/data/profile";

export default function ResumePreview() {
  return (
    <section className="mt-6" aria-label="Resume preview">
      <iframe
        title="Dhairya Dave resume PDF preview"
        src={profile.resume}
        className="hidden md:block w-full h-[80vh] border border-line"
      />
      <p className="md:hidden text-mute">
        On a smaller screen, use Open PDF or Download resume above to read the
        document.
      </p>
      <p className="hidden md:block mt-2 text-sm text-mute">
        If the preview is unavailable, open or download the PDF using the links
        above.
      </p>
    </section>
  );
}
