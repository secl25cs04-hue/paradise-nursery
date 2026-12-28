export const plantCategories = [
  {
    name: 'Air Purifying Plants',
    description: 'Freshen your space with beautiful, easy-care greenery.',
    plants: [
      { id: 'ap1', name: 'Snake Plant', price: 18, description: 'A resilient sculptural plant that thrives with little attention.', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700&q=85' },
      { id: 'ap2', name: 'Peace Lily', price: 24, description: 'Elegant white blooms and glossy leaves for a calm corner.', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700&q=85' },
      { id: 'ap3', name: 'Spider Plant', price: 16, description: 'A cheerful arching plant that is easy to grow and share.', image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=700&q=85' },
      { id: 'ap4', name: 'Areca Palm', price: 32, description: 'Soft, feathery fronds bring a tropical feel indoors.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700&q=85' },
      { id: 'ap5', name: 'Rubber Plant', price: 28, description: 'Bold dark leaves make a striking statement in any room.', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700&q=85' },
      { id: 'ap6', name: 'Boston Fern', price: 22, description: 'Lush cascading fronds add texture to shelves and baskets.', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&q=85' }
    ]
  },
  {
    name: 'Low Maintenance Plants',
    description: 'Lovely greenery that is forgiving of a busy schedule.',
    plants: [
      { id: 'lm1', name: 'ZZ Plant', price: 26, description: 'Glossy leaves and exceptional tolerance for low light.', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&q=85' },
      { id: 'lm2', name: 'Golden Pothos', price: 19, description: 'Trailing heart-shaped leaves with golden-green variegation.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700&q=85' },
      { id: 'lm3', name: 'Jade Plant', price: 21, description: 'A compact succulent with plump, rounded green leaves.', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&q=85' },
      { id: 'lm4', name: 'Aloe Vera', price: 17, description: 'A sun-loving succulent with architectural, fleshy leaves.', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&q=85' },
      { id: 'lm5', name: 'Cast Iron Plant', price: 29, description: 'A dependable leafy plant that handles imperfect conditions.', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&q=85' },
      { id: 'lm6', name: 'Chinese Evergreen', price: 25, description: 'Decorative patterned foliage in shades of green and silver.', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700&q=85' }
    ]
  },
  {
    name: 'Decorative Foliage Plants',
    description: 'Distinctive shapes and textures to make your room shine.',
    plants: [
      { id: 'df1', name: 'Monstera Deliciosa', price: 35, description: 'Iconic split leaves create a bold, tropical focal point.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700&q=85' },
      { id: 'df2', name: 'Calathea Orbifolia', price: 31, description: 'Rounded leaves with delicate silver-green stripes.', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&q=85' },
      { id: 'df3', name: 'Bird of Paradise', price: 48, description: 'Large upright leaves bring dramatic resort-style greenery.', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700&q=85' },
      { id: 'df4', name: 'Philodendron Brasil', price: 23, description: 'A trailing beauty with vibrant lime and deep-green leaves.', image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=700&q=85' },
      { id: 'df5', name: 'Fiddle Leaf Fig', price: 42, description: 'Large violin-shaped leaves give rooms a designer touch.', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700&q=85' },
      { id: 'df6', name: 'String of Pearls', price: 20, description: 'Delicate bead-like foliage spills beautifully over a pot.', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&q=85' }
    ]
  }
];

export const allPlants = plantCategories.flatMap((category) =>
  category.plants.map((plant) => ({ ...plant, category: category.name }))
);