import { images, type Img } from './images'

export type GalleryCategory = 'rooms' | 'cottages' | 'vailankanni'
export type GalleryItem = { id: string; cat: GalleryCategory; img: Img; layout: 'wide' | 'tall' | 'std' }

export const gallery: GalleryItem[] = [
  { id: 'g1', cat: 'cottages', img: images.twinB, layout: 'wide' },
  { id: 'g3', cat: 'rooms', img: images.roomAcA, layout: 'std' },
  { id: 'g4', cat: 'rooms', img: images.corridor, layout: 'tall' },
  { id: 'g5', cat: 'vailankanni', img: images.beachDusk, layout: 'wide' },
  { id: 'g6', cat: 'rooms', img: images.roomBed, layout: 'std' },
  { id: 'g7', cat: 'cottages', img: images.twinA, layout: 'std' },
  { id: 'g8', cat: 'rooms', img: images.bathroom, layout: 'tall' },
  { id: 'g9', cat: 'rooms', img: images.roomAcB, layout: 'wide' },
  { id: 'g10', cat: 'vailankanni', img: images.beachDay, layout: 'std' },
  { id: 'g12', cat: 'rooms', img: images.corridorDoor, layout: 'std' },
]
