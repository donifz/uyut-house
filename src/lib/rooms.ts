import type { StaticImageData } from "next/image";
import room1 from "@/assets/images/room1.jpg";
import room2 from "@/assets/images/room-2.jpg";
import room3 from "@/assets/images/room3.jpg";
import room4 from "@/assets/images/room4.jpg";
import { getPageContent, roomOffers } from "./seo";
import type { RoomSlug } from "./site-text";

/** Room cards in site order. `number` is the card number shown on the site and sent in the WhatsApp message. */
export const roomCatalog: Array<{ slug: RoomSlug; number: number; image: StaticImageData }> = [
  { slug: "quadruple-room", number: 1, image: room1 },
  { slug: "double-room", number: 2, image: room2 },
  { slug: "triple-room", number: 3, image: room3 },
  { slug: "comfort-room", number: 4, image: room4 },
];

export const roomSlugs = roomCatalog.map((room) => room.slug);

export type RoomView = {
  slug: RoomSlug;
  number: number;
  image: StaticImageData;
  title: string;
  placesText: string;
  price: number;
  person: number;
  places: number;
};

export function getRooms(locale?: string): RoomView[] {
  const content = getPageContent(locale);
  return roomCatalog.map((room, index) => ({
    slug: room.slug,
    number: room.number,
    image: room.image,
    title: content.rooms.items[index].title,
    placesText: content.rooms.items[index].placesText,
    price: roomOffers[index].roomPrice,
    person: roomOffers[index].personPrice,
    places: roomOffers[index].places,
  }));
}

export function findRoom(locale: string, slug: string): RoomView | undefined {
  return getRooms(locale).find((room) => room.slug === slug);
}

/** Path of a room page after the locale prefix. */
export function roomPath(slug: RoomSlug) {
  return `/rooms/${slug}`;
}
