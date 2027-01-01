const PRODUCTS=[
 {
  "name": "Dior Lip Glow",
  "brand": "Dior",
  "cat": "Бальзам для губ",
  "price": 38,
  "rating": 4.7,
  "type": "lip",
  "dupes": [
   {
    "name": "Baby Lips Berry",
    "brand": "Maybelline",
    "price": 6,
    "rating": 4.4,
    "sim": 82,
    "shop": "https://www.sephora.com",
    "description": "Maybelline Baby Lips Berry — доступная альтернатива в категории «Бальзам для губ». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Lip Glow Oil",
    "brand": "NYX",
    "price": 9,
    "rating": 4.5,
    "sim": 78,
    "shop": "https://www.ulta.com",
    "description": "NYX Lip Glow Oil — доступная альтернатива в категории «Бальзам для губ». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Tinted Lip Balm",
    "brand": "ELF",
    "price": 5,
    "rating": 4.3,
    "sim": 74,
    "shop": "https://www.elfcosmetics.com",
    "description": "ELF Tinted Lip Balm — доступная альтернатива в категории «Бальзам для губ». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Hydrating Lip Balm",
    "brand": "Burt’s Bees",
    "price": 4,
    "rating": 4.4,
    "sim": 73,
    "shop": "https://www.burtsbees.com",
    "description": "Бальзам с питательными маслами и воском.",
    "ingredients": "Масла семян подсолнечника, пчелиный воск",
    "size": "4.25 г",
    "benefit": "Питание и комфорт губ"
   },
   {
    "name": "Glow Lip Balm",
    "brand": "Catrice",
    "price": 4,
    "rating": 4.3,
    "sim": 71,
    "shop": "https://www.catrice.eu",
    "description": "Бюджетный оттеночный бальзам с сияющим финишем.",
    "ingredients": "Касторовое масло, смягчающие компоненты",
    "size": "4.5 г",
    "benefit": "Лёгкий оттенок и увлажнённый вид"
   },
   {
    "name": "Hydra Lip Balm",
    "brand": "Essence",
    "price": 3,
    "rating": 4.2,
    "sim": 69,
    "shop": "https://www.essence.eu",
    "description": "Повседневный бальзам для мягкости губ.",
    "ingredients": "Увлажняющие и смягчающие компоненты",
    "size": "4.0 г",
    "benefit": "Базовый уход на каждый день"
   }
  ]
 },
 {
  "name": "Crème de la Mer",
  "brand": "La Mer",
  "cat": "Крем для лица",
  "price": 210,
  "rating": 4.6,
  "type": "cream",
  "dupes": [
   {
    "name": "Nivea Creme",
    "brand": "Nivea",
    "price": 6,
    "rating": 4.6,
    "sim": 70,
    "shop": "https://www.amazon.com",
    "description": "Nivea Nivea Creme — доступная альтернатива в категории «Крем для лица». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Moisturizing Cream",
    "brand": "CeraVe",
    "price": 17,
    "rating": 4.8,
    "sim": 76,
    "shop": "https://www.ulta.com",
    "description": "CeraVe Moisturizing Cream — доступная альтернатива в категории «Крем для лица». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Natural Moisturizing Factors",
    "brand": "The Ordinary",
    "price": 8,
    "rating": 4.4,
    "sim": 68,
    "shop": "https://theordinary.com",
    "description": "The Ordinary Natural Moisturizing Factors — доступная альтернатива в категории «Крем для лица». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Moisturizing Cream",
    "brand": "Pond’s",
    "price": 8,
    "rating": 4.3,
    "sim": 65,
    "shop": "https://www.ponds.com",
    "description": "Плотный крем для смягчения сухих участков кожи.",
    "ingredients": "Глицерин, эмоленты",
    "size": "50 мл",
    "benefit": "Питательный крем для ежедневного ухода"
   },
   {
    "name": "Rich Moisture Cream",
    "brand": "Simple",
    "price": 9,
    "rating": 4.4,
    "sim": 68,
    "shop": "https://www.simple.co.uk",
    "description": "Увлажняющий крем с лаконичной формулой.",
    "ingredients": "Глицерин, витамин E",
    "size": "125 мл",
    "benefit": "Комфортное увлажнение без сложного ухода"
   },
   {
    "name": "Hydrating Face Cream",
    "brand": "Neutrogena",
    "price": 12,
    "rating": 4.5,
    "sim": 72,
    "shop": "https://www.neutrogena.com",
    "description": "Лёгкий крем-гель для поддержания увлажнённости.",
    "ingredients": "Гиалуроновая кислота",
    "size": "50 мл",
    "benefit": "Лёгкая гелевая текстура"
   }
  ]
 },
 {
  "name": "Pillow Talk Lipstick",
  "brand": "Charlotte Tilbury",
  "cat": "Помада",
  "price": 34,
  "rating": 4.6,
  "type": "lip",
  "dupes": [
   {
    "name": "Color Sensational",
    "brand": "Maybelline",
    "price": 9,
    "rating": 4.5,
    "sim": 85,
    "shop": "https://www.ulta.com",
    "description": "Maybelline Color Sensational — доступная альтернатива в категории «Помада». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Satin Lipstick",
    "brand": "ELF",
    "price": 6,
    "rating": 4.2,
    "sim": 77,
    "shop": "https://www.elfcosmetics.com",
    "description": "ELF Satin Lipstick — доступная альтернатива в категории «Помада». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Matte Ink Lipstick",
    "brand": "Maybelline",
    "price": 10,
    "rating": 4.5,
    "sim": 78,
    "shop": "https://www.maybelline.com",
    "description": "Стойкая жидкая помада с насыщенным цветом.",
    "ingredients": "Пигменты, плёнкообразующие компоненты",
    "size": "5 мл",
    "benefit": "Выразительный стойкий цвет"
   },
   {
    "name": "Hydra Matte Lipstick",
    "brand": "NYX",
    "price": 8,
    "rating": 4.3,
    "sim": 75,
    "shop": "https://www.nyxcosmetics.com",
    "description": "Комфортная матовая помада на каждый день.",
    "ingredients": "Смягчающие масла, пигменты",
    "size": "4.5 г",
    "benefit": "Матовый финиш с комфортным нанесением"
   },
   {
    "name": "Hydrating Core Lip Shine",
    "brand": "e.l.f.",
    "price": 7,
    "rating": 4.2,
    "sim": 73,
    "shop": "https://www.elfcosmetics.com",
    "description": "Помада-бальзам с полупрозрачным оттенком.",
    "ingredients": "Масла и смягчающие компоненты",
    "size": "3.2 г",
    "benefit": "Цвет и уход в одном продукте"
   }
  ]
 },
 {
  "name": "Advanced Night Repair",
  "brand": "Estée Lauder",
  "cat": "Сыворотка",
  "price": 115,
  "rating": 4.7,
  "type": "serum",
  "dupes": [
   {
    "name": "Hyaluronic Acid 2% + B5",
    "brand": "The Ordinary",
    "price": 9,
    "rating": 4.5,
    "sim": 66,
    "shop": "https://theordinary.com",
    "description": "The Ordinary Hyaluronic Acid 2% + B5 — доступная альтернатива в категории «Сыворотка». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Hydra Bomb Serum",
    "brand": "Garnier",
    "price": 14,
    "rating": 4.3,
    "sim": 64,
    "shop": "https://www.amazon.com",
    "description": "Garnier Hydra Bomb Serum — доступная альтернатива в категории «Сыворотка». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Hyaluronic Acid Serum",
    "brand": "The Inkey List",
    "price": 10,
    "rating": 4.5,
    "sim": 74,
    "shop": "https://www.theinkeylist.com",
    "description": "Увлажняющая сыворотка для ежедневного ухода.",
    "ingredients": "Гиалуроновая кислота, пептиды",
    "size": "30 мл",
    "benefit": "Помогает поддерживать увлажнённость"
   },
   {
    "name": "Hydrating Serum",
    "brand": "Revolution Skincare",
    "price": 11,
    "rating": 4.3,
    "sim": 68,
    "shop": "https://www.revolutionbeauty.com",
    "description": "Сыворотка для дополнительного увлажнения кожи.",
    "ingredients": "Гиалуроновая кислота",
    "size": "30 мл",
    "benefit": "Лёгкий слой увлажнения"
   },
   {
    "name": "Vitamin B5 Serum",
    "brand": "The Ordinary",
    "price": 9,
    "rating": 4.4,
    "sim": 70,
    "shop": "https://theordinary.com",
    "description": "Сыворотка с увлажняющими компонентами.",
    "ingredients": "Пантенол, гиалуроновая кислота",
    "size": "30 мл",
    "benefit": "Уход для ощущения комфорта"
   }
  ]
 },
 {
  "name": "Gloss Bomb",
  "brand": "Fenty Beauty",
  "cat": "Блеск для губ",
  "price": 22,
  "rating": 4.6,
  "type": "gloss",
  "dupes": [
   {
    "name": "Fat Oil Lip Drip",
    "brand": "NYX",
    "price": 9,
    "rating": 4.4,
    "sim": 80,
    "shop": "https://www.ulta.com",
    "description": "NYX Fat Oil Lip Drip — доступная альтернатива в категории «Блеск для губ». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Lip Gloss",
    "brand": "Revolution",
    "price": 6,
    "rating": 4.2,
    "sim": 72,
    "shop": "https://www.revolutionbeauty.com",
    "description": "Revolution Lip Gloss — доступная альтернатива в категории «Блеск для губ». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Butter Gloss",
    "brand": "NYX",
    "price": 6,
    "rating": 4.5,
    "sim": 82,
    "shop": "https://www.nyxcosmetics.com",
    "description": "Нелипкий блеск с мягким сиянием.",
    "ingredients": "Смягчающие компоненты",
    "size": "8 мл",
    "benefit": "Глянцевый финиш и комфорт"
   },
   {
    "name": "Juicy Bomb",
    "brand": "Essence",
    "price": 3,
    "rating": 4.4,
    "sim": 76,
    "shop": "https://www.essence.eu",
    "description": "Бюджетный блеск для губ с фруктовым ароматом.",
    "ingredients": "Смягчающие масла",
    "size": "10 мл",
    "benefit": "Лёгкий блеск на каждый день"
   },
   {
    "name": "Lip Gloss",
    "brand": "Makeup Revolution",
    "price": 5,
    "rating": 4.2,
    "sim": 72,
    "shop": "https://www.revolutionbeauty.com",
    "description": "Прозрачный блеск для сияющего покрытия.",
    "ingredients": "Смягчающие компоненты",
    "size": "4.5 мл",
    "benefit": "Прозрачный глянцевый финиш"
   }
  ]
 },
 {
  "name": "Touche Éclat",
  "brand": "YSL",
  "cat": "Хайлайтер-карандаш",
  "price": 42,
  "rating": 4.5,
  "type": "gloss",
  "dupes": [
   {
    "name": "Instant Age Rewind Concealer",
    "brand": "Maybelline",
    "price": 11,
    "rating": 4.4,
    "sim": 72,
    "shop": "https://www.ulta.com",
    "description": "Maybelline Instant Age Rewind Concealer — доступная альтернатива в категории «Хайлайтер-карандаш». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Halo Glow Stick",
    "brand": "ELF",
    "price": 8,
    "rating": 4.3,
    "sim": 69,
    "shop": "https://www.elfcosmetics.com",
    "description": "ELF Halo Glow Stick — доступная альтернатива в категории «Хайлайтер-карандаш». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Halo Glow Beauty Wand",
    "brand": "e.l.f.",
    "price": 9,
    "rating": 4.4,
    "sim": 76,
    "shop": "https://www.elfcosmetics.com",
    "description": "Жидкий подсвечивающий продукт для сияния кожи.",
    "ingredients": "Светоотражающие пигменты",
    "size": "10 мл",
    "benefit": "Мягкое свечение и подсветка"
   },
   {
    "name": "Instant Radiance Highlighter",
    "brand": "Revolution",
    "price": 7,
    "rating": 4.2,
    "sim": 70,
    "shop": "https://www.revolutionbeauty.com",
    "description": "Хайлайтер для деликатного сияния.",
    "ingredients": "Светоотражающие пигменты",
    "size": "8 мл",
    "benefit": "Акцент на выступающих зонах лица"
   },
   {
    "name": "Master Strobing Stick",
    "brand": "Maybelline",
    "price": 8,
    "rating": 4.3,
    "sim": 68,
    "shop": "https://www.maybelline.com",
    "description": "Кремовый хайлайтер в формате стика.",
    "ingredients": "Смягчающие компоненты, пигменты",
    "size": "9 г",
    "benefit": "Удобное точечное нанесение"
   }
  ]
 },
 {
  "name": "Sulwhasoo First Care Serum",
  "brand": "Sulwhasoo",
  "cat": "Сыворотка",
  "price": 94,
  "rating": 4.6,
  "type": "serum",
  "dupes": [
   {
    "name": "Snail Mucin 96%",
    "brand": "COSRX",
    "price": 25,
    "rating": 4.6,
    "sim": 63,
    "shop": "https://www.amazon.com",
    "description": "COSRX Snail Mucin 96% — доступная альтернатива в категории «Сыворотка». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Ginseng Essence",
    "brand": "Beauty of Joseon",
    "price": 17,
    "rating": 4.5,
    "sim": 67,
    "shop": "https://www.ulta.com",
    "description": "Beauty of Joseon Ginseng Essence — доступная альтернатива в категории «Сыворотка». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Advanced Snail 96 Mucin Essence",
    "brand": "COSRX",
    "price": 25,
    "rating": 4.6,
    "sim": 72,
    "shop": "https://www.cosrx.com",
    "description": "Эссенция с муцином улитки для увлажнения и ухода.",
    "ingredients": "Муцин улитки, бетаин",
    "size": "100 мл",
    "benefit": "Увлажнение и поддержка гладкости кожи"
   },
   {
    "name": "Ginseng Essence Water",
    "brand": "Beauty of Joseon",
    "price": 18,
    "rating": 4.5,
    "sim": 70,
    "shop": "https://beautyofjoseon.com",
    "description": "Эссенция с женьшенем для ежедневного ухода.",
    "ingredients": "Экстракт женьшеня, ниацинамид",
    "size": "150 мл",
    "benefit": "Лёгкая эссенция для ухода"
   },
   {
    "name": "Hydrating Facial Toner",
    "brand": "Hada Labo",
    "price": 14,
    "rating": 4.6,
    "sim": 68,
    "shop": "https://hadalabotokyo.com",
    "description": "Увлажняющий лосьон с гиалуроновой кислотой.",
    "ingredients": "Гиалуроновая кислота",
    "size": "170 мл",
    "benefit": "Многоуровневое увлажнение"
   }
  ]
 },
 {
  "name": "Rare Beauty Soft Pinch Blush",
  "brand": "Rare Beauty",
  "cat": "Румяна",
  "price": 23,
  "rating": 4.6,
  "type": "blush",
  "dupes": [
   {
    "name": "Cheek Puff",
    "brand": "Kylie/Essence",
    "price": 5,
    "rating": 4.2,
    "sim": 74,
    "shop": "https://www.ulta.com",
    "description": "Kylie/Essence Cheek Puff — доступная альтернатива в категории «Румяна». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Liquid Blush",
    "brand": "ELF Camo",
    "price": 7,
    "rating": 4.4,
    "sim": 79,
    "shop": "https://www.elfcosmetics.com",
    "description": "ELF Camo Liquid Blush — доступная альтернатива в категории «Румяна». Подойдёт тем, кто ищет похожий эффект без люксовой цены.",
    "ingredients": "Уточняйте полный INCI на упаковке производителя.",
    "size": "Смотрите актуальный объём на упаковке.",
    "benefit": "Альтернатива по назначению и финишу"
   },
   {
    "name": "Baby Got Blush",
    "brand": "Essence",
    "price": 5,
    "rating": 4.3,
    "sim": 76,
    "shop": "https://www.essence.eu",
    "description": "Кремовые румяна с естественным цветом.",
    "ingredients": "Пигменты, смягчающие компоненты",
    "size": "5 г",
    "benefit": "Лёгкий румянец и растушёвка"
   },
   {
    "name": "Soft Pinch Liquid Blush Alternative",
    "brand": "Makeup Revolution",
    "price": 7,
    "rating": 4.4,
    "sim": 78,
    "shop": "https://www.revolutionbeauty.com",
    "description": "Жидкие румяна с насыщенным пигментом.",
    "ingredients": "Пигменты, смягчающие компоненты",
    "size": "4.5 мл",
    "benefit": "Яркий цвет с возможностью наслаивания"
   },
   {
    "name": "Putty Blush",
    "brand": "e.l.f.",
    "price": 7,
    "rating": 4.4,
    "sim": 77,
    "shop": "https://www.elfcosmetics.com",
    "description": "Кремово-пудровые румяна с мягким финишем.",
    "ingredients": "Пигменты, эмоленты",
    "size": "10 г",
    "benefit": "Кремовая текстура, переходящая в пудровую"
   }
  ]
 }
];
