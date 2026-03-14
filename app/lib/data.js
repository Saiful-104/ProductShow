// Mock products data
export const products = [
  {
    id: '1',
    title: 'Premium Wireless Headphones',
    shortDescription: 'High-quality sound with noise cancellation',
    fullDescription: 'Experience crystal clear audio with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, and comfortable over-ear design. Perfect for music lovers and professionals.',
    price: '$299.99',
    priority: 'High',
    date: '2024-01-15',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
  },
  {
    id: '2',
    title: 'Smart Fitness Watch',
    shortDescription: 'Track your health and fitness goals',
    fullDescription: 'Stay on top of your fitness goals with our advanced smart watch. Monitors heart rate, steps, sleep quality, and features built-in GPS. Water-resistant and compatible with iOS and Android.',
    price: '$199.99',
    priority: 'Medium',
    date: '2024-01-20',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
  },
  {
    id: '3',
    title: 'Leather Laptop Bag',
    shortDescription: 'Stylish and durable laptop messenger bag',
    fullDescription: 'Handcrafted genuine leather bag that fits laptops up to 15 inches. Features multiple compartments for organization, adjustable shoulder strap, and brass hardware. Perfect for professionals.',
    price: '$149.99',
    priority: 'Low',
    date: '2024-01-25',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
  },
  {
    id: '4',
    title: 'Mechanical Keyboard',
    shortDescription: 'RGB mechanical keyboard for gaming and work',
    fullDescription: 'Enhance your typing experience with our mechanical keyboard. Features customizable RGB lighting, hot-swappable switches, and durable aluminum frame. Ideal for both gaming and productivity.',
    price: '$129.99',
    priority: 'Medium',
    date: '2024-02-01',
    imageUrl: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500',
    category: 'Electronics',
  },
  {
    id: '5',
    title: 'Ceramic Coffee Mug',
    shortDescription: 'Handcrafted ceramic mug with unique design',
    fullDescription: 'Start your day right with our artisanal ceramic coffee mug. Each piece is hand-thrown and glazed, making every mug unique. Microwave and dishwasher safe.',
    price: '$24.99',
    priority: 'Low',
    date: '2024-02-05',
    imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500',
    category: 'Home',
  },
  {
    id: '6',
    title: 'Yoga Mat',
    shortDescription: 'Eco-friendly non-slip yoga mat',
    fullDescription: 'Practice yoga comfortably with our eco-friendly mat. Made from natural rubber with excellent grip and cushioning. Includes carrying strap and comes in various colors.',
    price: '$49.99',
    priority: 'Medium',
    date: '2024-02-10',
    imageUrl: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500',
    category: 'Sports',
  },
  {
    id: '7',
    title: 'Desk Lamp',
    shortDescription: 'LED desk lamp with wireless charging',
    fullDescription: 'Illuminate your workspace with this modern LED lamp. Features adjustable brightness, color temperature control, and built-in wireless charging pad for your devices.',
    price: '$79.99',
    priority: 'Low',
    date: '2024-02-15',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    category: 'Home',
  },
  {
    id: '8',
    title: 'Backpack',
    shortDescription: 'Water-resistant travel backpack',
    fullDescription: 'Versatile backpack perfect for travel and daily use. Features laptop compartment, USB charging port, and anti-theft design. Made from durable water-resistant material.',
    price: '$89.99',
    priority: 'High',
    date: '2024-02-20',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
  },
];

// Helper functions
export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find(product => product.id === id);
}

export function addProduct(productData) {
  const newProduct = {
    id: String(products.length + 1),
    ...productData,
  };
  products.push(newProduct);
  return newProduct;
}

export function deleteProduct(id) {
  const index = products.findIndex(product => product.id === id);
  if (index !== -1) {
    products.splice(index, 1);
    return true;
  }
  return false;
}