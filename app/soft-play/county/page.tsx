import { permanentRedirect } from 'next/navigation'

/** /soft-play/county has no page of its own; the county list lives on /soft-play. */
export default function CountyIndex() {
  permanentRedirect('/soft-play')
}
