import { images, type Img } from './images'

export type Room = {
  slug: 'luxury-rooms' | 'cottages'
  index: string
  nameKey: string
  descKey: string
  longKey: string
  type: 'luxury' | 'cottage'
  photos: Img[]
}

// No sizes, occupancy, bed configs, prices or facilities are stated: none are confirmed yet.
export const rooms: Room[] = [
  {
    slug: 'luxury-rooms', index: '01', type: 'luxury',
    nameKey: 'rooms.luxury.name', descKey: 'rooms.luxury.desc', longKey: 'rooms.luxury.long',
    photos: [images.roomAcA, images.roomAcB, images.roomBed, images.bathroom],
  },
  {
    slug: 'cottages', index: '02', type: 'cottage',
    nameKey: 'rooms.cottage.name', descKey: 'rooms.cottage.desc', longKey: 'rooms.cottage.long',
    photos: [images.twinA, images.twinB, images.corridorDoor],
  },
]
