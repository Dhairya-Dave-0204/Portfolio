import PageHeader from '@/components/common/PageHeader'
import InternalLink from '@/components/common/InternalLink'
export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found">That address doesn't match anything here.</PageHeader>
      <div className="wrap pb-16">
        <InternalLink to="/">Go home</InternalLink>
      </div>
    </>
  )
}
