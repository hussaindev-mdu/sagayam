import { images, type Img } from './images'
import { mapsSearch } from './hotel'

export type Destination = { id: string; nameKey: string; descKey: string; img?: Img; mapsUrl: string }

// Church-related places were removed at the client's request. No distances or walking times are stated.
export const destinations: Destination[] = [
  { id: 'beach', nameKey: 'explore.beach.name', descKey: 'explore.beach.desc', img: images.beachDay,
    mapsUrl: mapsSearch('Vailankanni Beach, Tamil Nadu') },
]
