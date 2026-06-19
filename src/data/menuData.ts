/**
 * BIRYANI MENU DATA
 * ==================
 * Update biryani items here.
 * Each item: { id, name, description, price, image, isPopular, isNew, spiceLevel }
 * spiceLevel: 1 (mild) to 3 (hot)
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isPopular?: boolean;
  isNew?: boolean;
  spiceLevel?: 1 | 2 | 3;
  category: string;
  weight?: string;
}

export const menuData: MenuItem[] = [
  // ─── BIRYANI ────────────────────────────────────────────────────────────────
  {
    id: "b1",
    name: "Karachi Special Biryani",
    description:
      "Our legendary recipe — fragrant basmati rice layered with slow-cooked beef, whole spices & fried onions",
    price: 350,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80",
    isPopular: true,
    spiceLevel: 2,
    category: "biryani",
    weight: "Full Plate",
  },
  {
    id: "b2",
    name: "Chicken Biryani",
    description:
      "Tender chicken pieces marinated in yogurt & spices, layered with saffron-infused basmati rice",
    price: 320,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80",
    isPopular: true,
    spiceLevel: 2,
    category: "biryani",
    weight: "Full Plate",
  },
  {
    id: "b3",
    name: "Mutton Biryani",
    description:
      "Premium mutton slow-cooked to perfection with aromatic spices and long-grain basmati",
    price: 480,
    image:
      "https://images.unsplash.com/photo-1630851840633-f96999247032?w=600&q=80",
    isPopular: false,
    spiceLevel: 2,
    category: "biryani",
    weight: "Full Plate",
  },

  {
    id: "b6",
    name: "Biryani Family Deal",
    description:
      "Large portion of Karachi Special Biryani with raita, salad & 2 cold drinks",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80",
    isPopular: true,
    spiceLevel: 2,
    category: "biryani",
    weight: "Serves 4",
  },

  // ─── FAST FOOD ───────────────────────────────────────────────────────────────
  {
    id: "ff1",
    name: "Zinger Burger",
    description:
      "Crispy fried chicken fillet with spicy mayo, fresh lettuce & pickles in a brioche bun",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    isPopular: true,
    spiceLevel: 2,
    category: "fastfood",
  },
  {
    id: "ff2",
    name: "Double Beef Burger",
    description:
      "Two juicy beef patties, cheddar cheese, caramelised onions & signature sauce",
    price: 320,
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80",
    isPopular: true,
    spiceLevel: 1,
    category: "fastfood",
  },
  {
    id: "ff3",
    name: "Crispy Chicken Wrap",
    description: "Grilled chicken strips, garlic sauce, fresh vegetables in a toasted tortilla",
    price: 240,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
    spiceLevel: 1,
    category: "fastfood",
  },
  {
    id: "ff4",
    name: "Loaded Fries",
    description:
      "Crispy seasoned fries topped with cheese sauce, jalapeños & chicken chunks",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=600&q=80",
    isNew: true,
    category: "fastfood",
  },
  {
    id: "ff5",
    name: "Chicken Shawarma",
    description:
      "Slow-roasted spiced chicken with garlic sauce, pickles & fresh veggies",
    price: 200,
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80",
    isPopular: true,
    spiceLevel: 2,
    category: "fastfood",
  },
  {
    id: "ff6",
    name: "Fast Food Deal",
    description:
      "Zinger Burger + Loaded Fries + Large Drink — the ultimate combo",
    price: 580,
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80",
    isPopular: true,
    category: "fastfood",
  },

  // ─── CHINESE ─────────────────────────────────────────────────────────────────
  {
    id: "ch1",
    name: "Karachi-Style Chow Mein",
    description:
      "Stir-fried egg noodles with chicken, vegetables & our house soy-chilli sauce",
    price: 300,
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80",
    isPopular: true,
    spiceLevel: 2,
    category: "chinese",
  },
  {
    id: "ch2",
    name: "Special Fried Rice",
    description:
      "Wok-tossed fragrant rice with egg, prawns, chicken & crispy vegetables",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80",
    isPopular: true,
    category: "chinese",
  },
  {
    id: "ch3",
    name: "Manchurian Chicken",
    description:
      "Crispy chicken balls in tangy Manchurian sauce with bell peppers & spring onion",
    price: 350,
    image:
      "https://thumbs.dreamstime.com/b/chicken-manchurian-indian-chinese-cuisine-dish-breasts-bell-pepper-tomatoes-soy-sauce-pan-black-concrete-background-157968071.jpg?w=992",
    spiceLevel: 2,
    category: "chinese",
  },
  {
    id: "ch4",
    name: "Hot & Sour Soup",
    description:
      "Classic Karachi-style hot & sour soup with chicken, mushrooms & egg drops",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
    spiceLevel: 3,
    category: "chinese",
  },
  {
    id: "ch5",
    name: "Crispy Honey Chicken",
    description:
      "Golden fried chicken tossed in sweet honey glaze with sesame seeds",
    price: 380,
    image:
      "https://images.unsplash.com/photo-1606728035253-49e8a23146de?w=600&q=80",
    isNew: true,
    spiceLevel: 1,
    category: "chinese",
  },
  {
    id: "ch6",
    name: "Prawn Fried Rice",
    description:
      "Jumbo prawns stir-fried with fragrant basmati, soy sauce & fresh vegetables",
    price: 420,
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80",
    category: "chinese",
  },

  // ─── PIZZA ───────────────────────────────────────────────────────────────────
  {
    id: "pz1",
    name: "BBQ Chicken Pizza",
    description:
      "Smoky BBQ chicken, red onions & cheddar blend on a crispy hand-tossed base",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    isPopular: true,
    spiceLevel: 1,
    category: "pizza",
    weight: '12"',
  },
  {
    id: "pz2",
    name: "Beef Tikka Pizza",
    description:
      "Desi fusion — tandoori beef tikka with onions, capsicum & mozzarella",
    price: 700,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
    isPopular: true,
    spiceLevel: 2,
    category: "pizza",
    weight: '12"',
  },
  {
    id: "pz3",
    name: "Pepperoni Classic",
    description:
      "Generous pepperoni, rich tomato sauce & stretchy mozzarella — the timeless classic",
    price: 600,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80",
    category: "pizza",
    weight: '12"',
  },
  {
    id: "pz4",
    name: "Loaded Veggie Supreme",
    description:
      "Bell peppers, mushrooms, olives, corn, onions & three-cheese blend",
    price: 580,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    isNew: true,
    category: "pizza",
    weight: '12"',
  },
  {
    id: "pz5",
    name: "Double Deal Pizza",
    description:
      "Two 9\" pizzas of your choice with garlic bread & dipping sauces",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=600&q=80",
    isPopular: true,
    category: "pizza",
    weight: 'Two 9"',
  },
];

// Helper to get items by category
export const getMenuByCategory = (category: string): MenuItem[] => {
  return menuData.filter((item) => item.category === category);
};

// Helper to get popular items
export const getPopularItems = (): MenuItem[] => {
  return menuData.filter((item) => item.isPopular);
};
