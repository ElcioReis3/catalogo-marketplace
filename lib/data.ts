import type { Category, Product } from "@/types";

export const CONFIG = {
  STORE_NAME: "Seu Catalogo Online",
  WHATSAPP_NUMBER: "5598999999999", // formato: 55DDD9XXXXXXXX
  STRIPE_PUBLIC_KEY: "pk_test_SUA_CHAVE_AQUI",
  GOOGLE_CLIENT_ID: "SEU_GOOGLE_CLIENT_ID",
  CURRENCY_SYMBOL: "R$",
} as const;

export const CATEGORIES: Category[] = [
  { id: "todos",       label: "Todos",        icon: "🍽️" },
  { id: "lancamentos", label: "Lançamentos",  icon: "🔥" },
  { id: "burgers",     label: "Burgers",      icon: "🍔" },
  { id: "pizzas",      label: "Pizzas",       icon: "🍕" },
  { id: "bebidas",     label: "Bebidas",      icon: "🥤" },
  { id: "sobremesas",  label: "Sobremesas",   icon: "🍰" },
  { id: "saudavel",    label: "Saudável",     icon: "🥗" },
];

export const PRODUCTS: Product[] = [
  { id: 1,  name: "Smash Burger Clássico",    category: "burgers",     price: 32.9, originalPrice: 38.9, description: "Blend 200g, queijo americano, alface, tomate, picles, molho especial",             image: "🍔", badge: "Mais Pedido",  rating: 4.8, reviews: 342 },
  { id: 2,  name: "Double Bacon Smash",       category: "burgers",     price: 42.9,                      description: "Duplo blend 150g, bacon crocante, cheddar, cebola caramelizada, BBQ",              image: "🍔",                           rating: 4.9, reviews: 218, isNew: true },
  { id: 3,  name: "Veggie Burger",            category: "burgers",     price: 29.9,                      description: "Hambúrguer de grão-de-bico, rúcula, tomate seco, homus, pão integral",             image: "🥬", badge: "Vegano",       rating: 4.6, reviews: 89  },
  { id: 4,  name: "Pizza Margherita",         category: "pizzas",      price: 49.9, originalPrice: 59.9, description: "Molho san marzano, mussarela de búfala, manjericão, azeite",                      image: "🍕", badge: "Promoção",     rating: 4.7, reviews: 156 },
  { id: 5,  name: "Pizza Quatro Queijos",     category: "pizzas",      price: 55.9,                      description: "Mussarela, gorgonzola, parmesão, provolone, ervas finas",                         image: "🍕",                           rating: 4.8, reviews: 203 },
  { id: 6,  name: "Pizza Pepperoni",          category: "pizzas",      price: 52.9,                      description: "Mussarela, pepperoni artesanal, orégano, azeite",                                  image: "🍕", badge: "🔥 Hot",       rating: 4.9, reviews: 401 },
  { id: 7,  name: "Açaí Tradicional 500ml",  category: "sobremesas",  price: 22.9,                      description: "Açaí puro com granola, banana, leite condensado e mel",                           image: "🍇", badge: "Lançamento",   rating: 4.7, reviews: 67,  isNew: true },
  { id: 8,  name: "Brownie com Sorvete",      category: "sobremesas",  price: 18.9,                      description: "Brownie quentinho com sorvete de baunilha e calda de chocolate",                   image: "🍰",                           rating: 4.9, reviews: 142 },
  { id: 9,  name: "Milk Shake Baunilha",      category: "bebidas",     price: 16.9, originalPrice: 19.9, description: "Shake cremoso de baunilha com chantilly",                                         image: "🥤", badge: "Promoção",     rating: 4.5, reviews: 88  },
  { id: 10, name: "Limonada Suíça",           category: "bebidas",     price: 13.9,                      description: "Limão siciliano, leite condensado, gelo, hortelã",                                 image: "🍋",                           rating: 4.6, reviews: 95  },
  { id: 11, name: "Kombucha Gengibre",        category: "bebidas",     price: 14.9,                      description: "Fermentada artesanal, gengibre e limão, probióticos naturais",                    image: "🫙", badge: "Saudável",     rating: 4.4, reviews: 34,  isNew: true },
  { id: 12, name: "Bowl Proteico",            category: "saudavel",    price: 36.9,                      description: "Quinoa, frango grelhado, abacate, tomate, pepino, tahine, sementes",              image: "🥗", badge: "Alto Proteico", rating: 4.8, reviews: 112 },
  { id: 13, name: "Salada Caesar Premium",    category: "saudavel",    price: 28.9,                      description: "Romaine, croutons, parmesão, molho caesar, frango crocante",                      image: "🥗",                           rating: 4.5, reviews: 76  },
  { id: 14, name: "Smash BBQ Texano",         category: "lancamentos", price: 45.9,                      description: "Blend 200g, bacon, queijo pepper jack, jalapeño, anéis de cebola, BBQ defumado",  image: "🔥", badge: "NOVO",         rating: 4.9, reviews: 23,  isNew: true },
  { id: 15, name: "Tiramisu Clássico",        category: "sobremesas",  price: 19.9,                      description: "Receita italiana original, mascarpone, café espresso, cacau",                     image: "☕",                           rating: 4.9, reviews: 58  },
];
