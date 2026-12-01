import { useState } from 'react'

/** Shows the image, or an elegant placeholder if the file is missing. */
export default function SafeImage({ src, alt, label, className = '' }: { src: string; alt: string; label: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-emerald ${className}`}>
        <span className="px-6 text-center font-serif text-2xl text-gold/70">{label}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover object-top ${className}`} />
}
