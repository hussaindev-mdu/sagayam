// Central image registry. Replace any file in src/assets/images with an original
// client photograph (same filename) and every section updates automatically.
import roomAcA from '../assets/images/room-ac-a.webp'
import roomAcASm from '../assets/images/room-ac-a-sm.webp'
import roomAcB from '../assets/images/room-ac-b.webp'
import roomAcBSm from '../assets/images/room-ac-b-sm.webp'
import roomBed from '../assets/images/room-bed.webp'
import roomBedSm from '../assets/images/room-bed-sm.webp'
import bathroom from '../assets/images/bathroom.webp'
import bathroomSm from '../assets/images/bathroom-sm.webp'
import twinA from '../assets/images/twin-a.webp'
import twinASm from '../assets/images/twin-a-sm.webp'
import twinB from '../assets/images/twin-b.webp'
import twinBSm from '../assets/images/twin-b-sm.webp'
import corridor from '../assets/images/corridor.webp'
import corridorSm from '../assets/images/corridor-sm.webp'
import corridorDoor from '../assets/images/corridor-door.webp'
import corridorDoorSm from '../assets/images/corridor-door-sm.webp'
import beachDusk from '../assets/images/beach-dusk.webp'
import beachDuskSm from '../assets/images/beach-dusk-sm.webp'
import beachDay from '../assets/images/beach-day.webp'
import beachDaySm from '../assets/images/beach-day-sm.webp'

export type Img = { src: string; sm: string; w: number; h: number; alt: string; position?: string }

const mk = (src: string, sm: string, w: number, h: number, alt: string, position?: string): Img => ({ src, sm, w, h, alt, position })

export const images = {
  roomAcA: mk(roomAcA, roomAcASm, 1600, 900, 'Double bed with striped linen, carved teak frame and marble feature wall', '40% 50%'),
  roomAcB: mk(roomAcB, roomAcBSm, 1600, 900, 'Air-conditioned room with carved teak bed and marble walls', '35% 50%'),
  roomBed: mk(roomBed, roomBedSm, 1600, 900, 'Carved teak double bed dressed in striped linen', '50% 55%'),
  bathroom: mk(bathroom, bathroomSm, 900, 1600, 'Bathroom with grey marble-finish tiles and rainfall shower'),
  twinA: mk(twinA, twinASm, 1600, 900, 'Twin carved teak beds in a spacious room with a marble feature wall', '45% 55%'),
  twinB: mk(twinB, twinBSm, 1600, 900, 'Two carved teak beds with striped linen against a dark marble wall', '30% 55%'),
  corridor: mk(corridor, corridorSm, 900, 1600, 'Marble-clad corridor with panelled timber doors and a wooden ceiling'),
  corridorDoor: mk(corridorDoor, corridorDoorSm, 1600, 900, 'Room door beside a veined marble wall', '30% 50%'),
  beachDusk: mk(beachDusk, beachDuskSm, 1600, 1200, 'Calm evening sea and sand at Vailankanni beach', '50% 60%'),
  beachDay: mk(beachDay, beachDaySm, 1600, 1200, 'Daytime shoreline and sea at Vailankanni beach'),
}
