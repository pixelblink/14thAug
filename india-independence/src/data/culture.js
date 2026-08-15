const commons = (file, width = 1000) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`

export const culture = [
  {
    title: 'Festivals',
    category: 'CELEBRATION',
    description: 'From Diwali lights to regional harvests, India’s calendar is a mosaic of living traditions.',
    image: commons('Diwali In India.jpg'),
    alt: 'Diwali lamps and lights in India',
    source: 'Wikimedia Commons — Diwali In India.jpg',
  },
  {
    title: 'Classical Dance',
    category: 'MOVEMENT',
    description: 'Forms such as Bharatanatyam carry stories, mythology and emotion through disciplined movement.',
    image: commons('Bharat Natyam dancers in performing in Bharat Bhavan Bhopal 1.jpg'),
    alt: 'Bharatanatyam dancers performing at Bharat Bhavan in Bhopal',
    source: 'Wikimedia Commons — Bharat Natyam dancers in performing in Bharat Bhavan Bhopal 1.jpg',
  },
  {
    title: 'Music',
    category: 'SOUND',
    description: 'Hindustani and Carnatic traditions sit alongside folk and devotional music across the country.',
    image: commons('Sitar a string instrument.jpg'),
    alt: 'Sitar, a traditional North Indian string instrument',
    source: 'Wikimedia Commons — Sitar a string instrument.jpg',
  },
  {
    title: 'Architecture',
    category: 'PLACE',
    description: 'Monuments, temples, mosques and regional building traditions tell stories across centuries.',
    image: commons('Taj Mahal India.jpg'),
    alt: 'Taj Mahal in Agra, India',
    source: 'Wikimedia Commons — Taj Mahal India.jpg',
  },
  {
    title: 'Food',
    category: 'FLAVOUR',
    description: 'Regional ingredients, techniques and spices create a culinary landscape as diverse as the country itself.',
    image: commons('INDIAN thali.jpg'),
    alt: 'Indian thali with a variety of dishes',
    source: 'Wikimedia Commons — INDIAN thali.jpg',
  },
  {
    title: 'Traditional Clothing',
    category: 'TEXTILE',
    description: 'Saris, regional dress, weaving traditions and ceremonial clothing carry identity through fabric.',
    image: commons('Cultural costume.jpg'),
    alt: 'Traditional Indian cultural clothing',
    source: 'Wikimedia Commons — Cultural costume.jpg',
  },
  {
    title: 'Art',
    category: 'CRAFT',
    description: 'Folk traditions such as Madhubani turn walls, cloth and paper into vivid visual storytelling.',
    image: commons('Madhubani painting.jpg'),
    alt: 'Madhubani painting from the Crafts Museum in New Delhi',
    source: 'Wikimedia Commons — Madhubani painting.jpg',
  },
  {
    title: 'Languages',
    category: 'VOICE',
    description: 'India’s many languages and scripts are part of the country’s cultural texture and everyday identity.',
    image: commons('Different scripts of different languages of India.jpg'),
    alt: 'Different scripts representing languages of India',
    source: 'Wikimedia Commons — Different scripts of different languages of India.jpg',
  },
]
