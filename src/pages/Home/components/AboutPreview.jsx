import Section from '@/components/common/Section'
import InternalLink from '@/components/common/InternalLink'
export default function AboutPreview() {
  return (
    <Section title="About">
      <p className="max-w-xl text-lg">
        I'm an Information Technology graduate who enjoys building complete software systems, from
        the interface people use to the data and intelligence behind it.
      </p>
      <InternalLink to="/about">More about me</InternalLink>
    </Section>
  )
}
