export const FB_URL = "https://www.facebook.com/letsgotourandtravel1/";
export const SITE_URL = "https://exploreletsgo.com/";

export const SERVICE_AREAS = [
  "Berhampore",
  "Murshidabad",
  "Lalbag",
  "Malda",
  "Nadia",
] as const;

export type Destination = {
  slug: string;
  name: string;
  region: string;
  blurb: string;
  highlights: string[];
  img: string;
};

export const DESTINATIONS: Destination[] = [
  {
    slug: "darjeeling",
    name: "Darjeeling",
    region: "West Bengal",
    blurb: "Ride the UNESCO-listed toy train through tea gardens and wake up to Kanchenjunga sunrises.",
    highlights: ["Himalayan Railway toy train", "Tiger Hill sunrise", "Tea garden tours"],
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Darjeeling_Himalayan_Railway%2Ctoy_train_%281%29.jpg/960px-Darjeeling_Himalayan_Railway%2Ctoy_train_%281%29.jpg",
  },
  {
    slug: "sikkim",
    name: "Sikkim",
    region: "North-East India",
    blurb: "Alpine lakes, monastery trails and mountain passes in the heart of the eastern Himalaya.",
    highlights: ["Gurudongmar Lake", "Monastery circuit", "Mountain trekking"],
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg/960px-Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg",
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "South India",
    blurb: "Glide through the backwaters of Alleppey and unwind on the Malabar coast.",
    highlights: ["Alleppey houseboats", "Backwater cruises", "Ayurveda & beaches"],
    img: "https://images.pexels.com/photos/17928231/pexels-photo-17928231/free-photo-of-passenger-ship-sailing-on-tropical-river.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    region: "North India",
    blurb: "Shikara rides on Dal Lake, snow-dusted peaks and Mughal gardens in full bloom.",
    highlights: ["Dal Lake shikaras", "Gulmarg gondola", "Mughal gardens"],
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/960px-Dal_Lake_Hazratbal_Srinagar.jpg",
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    region: "North-West India",
    blurb: "Palaces, forts and desert colour across the land of kings.",
    highlights: ["Hawa Mahal & Amber Fort", "Desert safaris", "Heritage havelis"],
    img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "thailand",
    name: "Thailand",
    region: "South-East Asia",
    blurb: "Longtail boats, island hops and street food — our most-loved international escape.",
    highlights: ["Krabi longtail boats", "Island hopping", "Bangkok & Pattaya"],
    img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
  },
];
