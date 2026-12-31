import Section from "@/components/common/Section";
import InternalLink from "@/components/common/InternalLink";
export default function AboutPreview() {
  return (
    <Section title="A little about me.">
      <p className="max-w-xl text-lg">
        I'm an Information Technology graduate who enjoys understanding how
        things work and building solutions around them. My journey from frontend
        development to full-stack engineering and machine learning has shaped
        how I approach problems — with curiosity, structure and a willingness to
        keep learning.
      </p>
      <InternalLink to="/about">More about me</InternalLink>
    </Section>
  );
}
