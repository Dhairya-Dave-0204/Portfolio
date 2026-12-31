import { intro, photoSlots } from '@/data/personal'
export default function BeyondCode() {
  return (
    <>
      <p className="max-w-xl">{intro}</p>
      <div className="mt-6 grid grid-cols-5 gap-3">
        {photoSlots.map(({ label, className }) => (
          <div key={label} className={`bg-alt flex items-end p-3 text-sm text-mute ${className}`}>
            {label}: photo to come
          </div>
        ))}
      </div>
    </>
  )
}
