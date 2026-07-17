/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review, GalleryItem, InstagramPost, Differentiator } from './types';

// Asset paths for the generated high-quality images
export const IMAGES = {
  hero: '/src/assets/images/kinata_hero_gelato_1784326107431.jpg',
  about: '/src/assets/images/kinata_artisan_process_1784326117693.jpg',
  supremeDessert: '/src/assets/images/kinata_gourmet_dessert_1784326128079.jpg',
  facade: '/src/assets/images/kinata_facade_original_1784327951110.jpg',
  ganacheTopping: '/src/assets/images/kinata_ganache_topping_1784328530651.jpg'
};

export const PRODUCTS: Product[] = [
  {
    id: 'sorv-pistache',
    name: 'Pistache Siciliano Premium',
    description: 'Gelato artesanal feito com pasta de pistache siciliano puro, finalizado com pistaches crocantes torrados. Cremoso, de sabor intenso e levemente salgado.',
    category: 'sorvetes',
    image: IMAGES.about, // Using our freshly generated pistachio process image!
    tags: ['Mais Vendido', 'Premium', 'Sem Glúten'],
    isPremium: true
  },
  {
    id: 'sorv-doce-leite',
    name: 'Doce de Leite Trufado',
    description: 'Gelato de doce de leite argentino legítimo, mesclado com fios generosos de doce de leite cremoso cozido e lascas de chocolate meio amargo.',
    category: 'sorvetes',
    image: 'https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&q=80&w=800',
    tags: ['Artesanal', 'Cremoso']
  },
  {
    id: 'sorv-belga',
    name: 'Chocolate Belga Extra Amargo 70%',
    description: 'Gelato intenso de cacau belga premium 70%. Textura aveludada incomparável e sabor marcante para os verdadeiros amantes de chocolate escuro.',
    category: 'sorvetes',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800',
    tags: ['Intenso', 'Vegano']
  },
  {
    id: 'sorv-morango',
    name: 'Morango do Bosque Sorbet',
    description: 'Feito com polpa pura de morangos silvestres selecionados. Base de água purificada, incrivelmente leve, refrescante e frutado.',
    category: 'sorvetes',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=800',
    tags: ['Zero Lactose', 'Refrescante']
  },
  {
    id: 'sorv-ninho-nutella',
    name: 'Ninho com Nutella Cremoso',
    description: 'Uma combinação sublime do autêntico gelato de leite Ninho artesanal com generosos espirais de creme de avelã Nutella original.',
    category: 'sorvetes',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800',
    tags: ['Favorito', 'Kids Friendly']
  },
  {
    id: 'acai-supreme',
    name: 'Açaí Orgânico Kinata',
    description: 'Açaí especial sem adição de xaropes artificiais, batido na hora e servido com morangos frescos, banana em rodelas, granola artesanal e mel silvestre.',
    category: 'acais',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=800',
    tags: ['Energético', 'Orgânico']
  },
  {
    id: 'acai-trufado',
    name: 'Taça de Açaí Trufado com Leite Ninho',
    description: 'Camadas generosas de açaí cremoso intercaladas com leite condensado premium, creme de leite Ninho e creme trufado de chocolate branco.',
    category: 'acais',
    image: 'https://images.unsplash.com/photo-1589733901241-5e53429e145e?auto=format&fit=crop&q=80&w=800',
    tags: ['Doce', 'Completo']
  },
  {
    id: 'shake-pistache',
    name: 'Milk-shake de Pistache Supremo',
    description: 'Gelato de pistache artesanal batido com leite integral fresco, servido com borda de ganache branca e pistaches triturados salpicados.',
    category: 'shakes',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800',
    tags: ['Especialidade', 'Creamy']
  },
  {
    id: 'shake-belga',
    name: 'Milk-shake Belga Brownie',
    description: 'Gelato de chocolate Belga batido, calda artesanal de chocolate meio amargo, pedacinhos de brownie de chocolate e chantilly fresco batido.',
    category: 'shakes',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800',
    tags: ['Gourmet', 'Irresistível']
  },
  {
    id: 'picol-limao',
    name: 'Picolé de Limão Siciliano com Manjericão',
    description: 'Um picolé refrescante feito com suco natural de limões sicilianos frescos e um toque sutil de folhas frescas de manjericão.',
    category: 'picoles',
    image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&q=80&w=800',
    tags: ['Fit', 'Refrescante']
  },
  {
    id: 'picol-coco-belga',
    name: 'Picolé de Coco com Cobertura Belga',
    description: 'Picolé cremoso de coco natural com pedacinhos de coco fresco ralado, mergulhado em uma casquinha crocante de chocolate belga ao leite.',
    category: 'picoles',
    image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&q=80&w=800',
    tags: ['Crocante', 'Glúten-Free']
  },
  {
    id: 'sob-supreme',
    name: 'Taça Suprema Kinata',
    description: 'Uma reinterpretação premium inspirada no Petit Gateau clássico. Bolo vulcão de chocolate acompanhado por três generosas bolas de gelato artesanal (pistache, chocolate Belga e baunilha Madagascar) mergulhados em uma densa calda de ganache quente.',
    category: 'sobremesas',
    image: IMAGES.supremeDessert, // Using our freshly generated supreme dessert!
    tags: ['Exclusivo', 'Para Compartilhar', 'Assinatura'],
    isPremium: true
  },
  {
    id: 'sob-waffle',
    name: 'Waffle Belga com Sorvete e Frutas',
    description: 'Waffle preparado na hora, crocante por fora e macio por dentro. Servido com duas bolas de gelato à sua escolha, morangos e mirtilos frescos e calda de caramelo salgado.',
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&q=80&w=800',
    tags: ['Quente & Frio']
  },
  {
    id: 'cob-ganache',
    name: 'Calda Quente de Ganache Belga',
    description: 'Nossa ganache caseira rica em cacau, servida quente para derreter delicadamente sobre o seu gelato preferido.',
    category: 'coberturas',
    image: IMAGES.ganacheTopping,
    tags: ['Feito em Casa']
  },
  {
    id: 'cob-frutas',
    name: 'Geleia de Frutas Vermelhas Silvestres',
    description: 'Calda artesanal rústica preparada lentamente com morangos, amoras, framboesas frescas e um leve toque de raspas de limão.',
    category: 'coberturas',
    image: 'https://images.unsplash.com/photo-1589114900015-c6b6c9f3c6f2?auto=format&fit=crop&q=80&w=800',
    tags: ['Frutas Reais']
  }
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    id: 'diff-ingredients',
    title: 'Ingredientes Selecionados',
    description: 'Utilizamos apenas polpas de frutas frescas, cacau belga legítimo e pasta de pistache importada de alta qualidade. Sem corantes artificiais.',
    iconName: 'Sparkles'
  },
  {
    id: 'diff-artisan',
    title: 'Produção Artesanal',
    description: 'Nossos gelatos são produzidos diariamente em pequenos lotes para garantir a máxima cremosidade, textura perfeita e frescor incomparável.',
    iconName: 'ChefHat'
  },
  {
    id: 'diff-family',
    title: 'Ambiente Familiar',
    description: 'Um espaço moderno, acolhedor e seguro, projetado com carinho para reunir famílias e amigos para momentos inesquecíveis.',
    iconName: 'Users'
  },
  {
    id: 'diff-fresh',
    title: 'Sempre Frescos',
    description: 'Nossos produtos possuem rotatividade diária rápida. Cada scoop servido é uma experiência de frescor supremo e naturalidade.',
    iconName: 'Clock'
  },
  {
    id: 'diff-exclusivo',
    title: 'Sabores Autorais',
    description: 'Criamos combinações inovadoras e exclusivas de sabores inspirados no paladar brasileiro com o rigor técnico da tradição italiana.',
    iconName: 'Award'
  },
  {
    id: 'diff-atendimento',
    title: 'Atendimento de Excelência',
    description: 'Nossa equipe compartilha a paixão pela hospitalidade. Oferecemos um atendimento atencioso, caloroso e pronto para surpreender.',
    iconName: 'Heart'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Juliana Marcondes',
    role: 'Cliente Local (Barretos)',
    comment: 'O melhor sorvete que já provei! O Pistache Premium é de outro mundo, dá para sentir os pedacinhos crocantes de verdade. O ambiente de Barretos é super aconchegante e o atendimento é excelente. Nota mil!',
    rating: 5,
    date: 'Há 1 semana'
  },
  {
    id: 'rev-2',
    name: 'Mateus Carvalho',
    role: 'Guia Local Google',
    comment: 'Excelente qualidade. A Kinata realmente se destaca pelo processo artesanal. O sorvete Belga 70% é sensacional, nada enjoativo, pura intensidade de cacau. Preços justos pela altíssima qualidade premium entregue.',
    rating: 5,
    date: 'Há 2 semanas'
  },
  {
    id: 'rev-3',
    name: 'Carolina Prestes',
    role: 'Amante de Gelatos',
    comment: 'A Taça Suprema é a sobremesa perfeita! Compartilhei com a minha família e todo mundo ficou impressionado. É muito mais que uma sorveteria comum, é uma experiência gourmet de alto nível.',
    rating: 5,
    date: 'Há 1 mês'
  },
  {
    id: 'rev-4',
    name: 'Ricardo Silveira',
    role: 'Cliente Assíduo',
    comment: 'Venho quase todo fim de semana com meus filhos. O ambiente é super agradável e fresco, ideal para o calor de Barretos. O atendimento do pessoal é sempre fantástico e muito rápido!',
    rating: 5,
    date: 'Há 3 dias'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Nosso Gelato de Pistache Siciliano',
    description: 'Sabor clássico preparado diariamente com os melhores pistaches selecionados.',
    image: IMAGES.about,
    category: 'produtos'
  },
  {
    id: 'gal-2',
    title: 'Taça Suprema de Assinatura',
    description: 'Sobremesa clássica que combina bolo vulcão com gelatos artesanais e calda quente.',
    image: IMAGES.supremeDessert,
    category: 'produtos'
  },
  {
    id: 'gal-3',
    title: 'Fachada Icônica Kinata',
    description: 'Nossa charmosa fachada em Barretos, com cores convidativas e espaço aconchegante.',
    image: IMAGES.facade,
    category: 'ambientes'
  },
  {
    id: 'gal-4',
    title: 'Ingredientes Naturais e Saudáveis',
    description: 'Morangos frescos silvestres selecionados um a um para nossos sorbets.',
    image: 'https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&q=80&w=800',
    category: 'detalhes'
  },
  {
    id: 'gal-5',
    title: 'Textura Perfeita e Sedosa',
    description: 'A cremosidade característica do verdadeiro gelato artesanal batido lentamente.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800',
    category: 'detalhes'
  },
  {
    id: 'gal-6',
    title: 'Momentos Acolhedores',
    description: 'Mesas externas ideais para desfrutar de um delicioso gelato sob a sombra.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    category: 'ambientes'
  }
];

export const INSTAGRAM_FEED: InstagramPost[] = [
  {
    id: 'ig-1',
    imageUrl: IMAGES.about,
    likes: 245,
    comments: 18,
    caption: 'Cremosidade que você consegue sentir só de olhar! Esse é o nosso Pistache Siciliano Premium 🍦💚 #sorveteriakinata #artesanal',
    link: 'https://www.instagram.com/sorveteriakinatabarretos/'
  },
  {
    id: 'ig-2',
    imageUrl: IMAGES.supremeDessert,
    likes: 412,
    comments: 32,
    caption: 'Fim de semana combina com a nossa incrível Taça Suprema! Um petit gateau vulcão especial cercado de gelatos artesanais quentes e frios 🍫🌋🍨 #kinatabarretos',
    link: 'https://www.instagram.com/sorveteriakinatabarretos/'
  },
  {
    id: 'ig-3',
    imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800',
    likes: 189,
    comments: 11,
    caption: 'Feito com amor, servido com carinho. Qual o seu sabor favorito para refrescar a tarde de hoje? 🥛✨ #sorveteartesanal #barretos',
    link: 'https://www.instagram.com/sorveteriakinatabarretos/'
  },
  {
    id: 'ig-4',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=800',
    likes: 301,
    comments: 24,
    caption: 'Procurando energia saudável? Nosso açaí orgânico Kinata é batido na hora com os melhores acompanhamentos selecionados! 🍇🍓🍌 #acaikinata #fitness',
    link: 'https://www.instagram.com/sorveteriakinatabarretos/'
  },
  {
    id: 'ig-5',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800',
    likes: 156,
    comments: 9,
    caption: 'Bateu aquela sede? Experimente nossos Milk-shakes cremosos! Uma explosão de sabor com calda caseira e gelato de verdade. 🥤😋 #milkshake #gourmet',
    link: 'https://www.instagram.com/sorveteriakinatabarretos/'
  },
  {
    id: 'ig-6',
    imageUrl: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&q=80&w=800',
    likes: 278,
    comments: 15,
    caption: 'Nossos picolés artesanais de limão siciliano trazem a refrescância perfeita para qualquer hora do dia! 🍋🍃 #refrescante #natural',
    link: 'https://www.instagram.com/sorveteriakinatabarretos/'
  }
];
