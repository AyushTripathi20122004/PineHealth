const defaultStays = [
  { slug: 'cedar-nest', name: 'The Cedar Nest', type: 'Forest cabin', price: 7800, guests: 2, beds: 1, image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85', image2: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=80', tag: 'Most loved', description: 'A tucked-away hideout for slow mornings, cedar-scented evenings, and two people who need a little quiet.' },
  { slug: 'pine-and-peaks', name: 'Pine & Peaks', type: 'Mountain chalet', price: 12500, guests: 4, beds: 2, image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=85', image2: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80', tag: 'Panorama view', description: 'A generous timber chalet with a private balcony opening to the long ridgelines of the Dhauladhars.' },
  { slug: 'the-a-frame', name: 'The A-Frame', type: 'Design cabin', price: 9800, guests: 3, beds: 1, image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85&sat=-20', image2: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80', tag: 'A little different', description: 'A considered little A-frame, with a wood stove, wide windows, and just enough room to disappear for a while.' },
  { slug: 'orchard-house', name: 'Orchard House', type: 'Family cottage', price: 15800, guests: 6, beds: 3, image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85&brightness=10', image2: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80', tag: 'Room to gather', description: 'A warm, roomy home set among old apple trees, made for long tables and even longer conversations.' },
]
const savedCottages = (() => {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(window.localStorage.getItem('pine-hearth-admin-cottages') || '[]') } catch { return [] }
})()
export const stays = [
  ...defaultStays,
  ...savedCottages.map((cottage) => ({
    slug: cottage.id,
    name: cottage.name,
    type: 'Private cottage',
    price: Number(cottage.price),
    guests: Math.max(1, Number(cottage.rooms) * 2),
    beds: Number(cottage.rooms),
    image: cottage.images?.[0] || defaultStays[0].image,
    image2: cottage.images?.[1] || cottage.images?.[0] || defaultStays[0].image2,
    tag: 'New stay',
    description: cottage.description || 'A new stay at Pine & Hearth.',
    facilities: cottage.facilities || [],
    video: cottage.video || '',
  })),
]
export const slides = [
  { image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/59/9e/2f/caption.jpg?w=1400&h=-1&s=1', kicker: 'An open window to the hills', title: 'Stay where the\nmorning lingers.', location: 'The Himalayas · Himachal Pradesh' },
  { image: 'https://www.hushstays.com/api/img?u=https%3A%2F%2Fc6gicsbeip.ufs.sh%2Ff%2Fdad268zNEp3WW0mwFbB5Fb9VLksePK7AH0hQR4M8fGD6EXBd&w=1280', kicker: 'A little closer to the clouds', title: 'Where Luxury Meets Serenity', location: 'Mashobra · Shimla, Himachal Pradesh' },
  { image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/09/88/e8/the-chalets-naldehra.jpg?w=1400&h=800&s=1', kicker: 'Leave the hurry behind', title: 'Find your way\nback to stillness.', location: 'Cedar forest · 7,200 ft above the everyday' },
  { image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/dc/c8/30/caption.jpg?w=1400&h=800&s=1', kicker: 'Made for the in-between moments', title: 'A cabin. The pines.\nNothing else.', location: 'Mashobra · Shimla, Himachal Pradesh' },
]
export const money = (n) => `₹${n.toLocaleString('en-IN')}`
