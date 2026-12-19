const items = [
  {
    "id": "milk",
    "name": "Leche clásica",
    "brand": "La Serenísima",
    "size": "1 L",
    "price": 1850,
    "group": "leche",
    "emoji": "🥛",
    "tint": "#e2edf1",
    "img": "779/074/236/3008/front_en.3.200.jpg",
    "category": "Lácteos",
    "aliases": [
      "leche",
      "leches",
      "leche clasica",
      "leche entera"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790742363008",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "milk2",
    "name": "Leche descremada",
    "brand": "La Serenísima",
    "size": "1 L",
    "price": 1790,
    "group": "leche",
    "emoji": "🥛",
    "tint": "#e8edf4",
    "img": "779/074/236/3107/front_en.3.200.jpg",
    "category": "Lácteos",
    "aliases": [
      "leche",
      "leches",
      "leche descremada"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790742363107",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "yerba",
    "name": "Yerba mate",
    "brand": "Playadito",
    "size": "500 g",
    "price": 3350,
    "group": "yerba",
    "emoji": "🧉",
    "tint": "#f4e9bd",
    "img": "779/370/400/0911/front_es.93.200.jpg",
    "category": "Almacén",
    "aliases": [
      "yerba",
      "yerbas",
      "yerba mate",
      "playadito",
      "playaditos"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7793704000911",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "yerba2",
    "name": "Yerba mate",
    "brand": "Piporé",
    "size": "500 g",
    "price": 2980,
    "group": "yerba",
    "emoji": "🧉",
    "tint": "#e6ead2",
    "img": "779/375/000/0019/front_fr.15.200.jpg",
    "category": "Almacén",
    "aliases": [
      "yerba",
      "yerbas",
      "yerba mate",
      "pipore",
      "pipores"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7793750000019",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "sugar",
    "name": "Azúcar clásica",
    "brand": "Ledesma",
    "size": "1 kg",
    "price": 1620,
    "group": "azucar",
    "emoji": "🛍️",
    "tint": "#dfeaf4",
    "img": "779/254/026/0138/front_es.1.200.jpg",
    "category": "Almacén",
    "aliases": [
      "azucar",
      "azucares",
      "azucar clasica",
      "ledesma",
      "ledesmas"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792540260138",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "cola",
    "name": "Gaseosa original",
    "brand": "Coca-Cola",
    "size": "1,5 L",
    "price": 2490,
    "group": "coca cola",
    "emoji": "🥤",
    "tint": "#f4ded8",
    "img": "779/089/500/0430/front_es.38.200.jpg",
    "category": "Bebidas",
    "aliases": [
      "coca cola",
      "coca",
      "cocas",
      "gaseosa cola",
      "gaseosa coca cola"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790895000430",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "zero",
    "name": "Gaseosa Zero",
    "brand": "Coca-Cola",
    "size": "1,5 L",
    "price": 2490,
    "group": "coca cola",
    "emoji": "🥤",
    "tint": "#e4e4e4",
    "img": "779/089/506/7556/front_es.29.200.jpg",
    "category": "Bebidas",
    "aliases": [
      "coca cola",
      "coca",
      "cocas",
      "coca zero",
      "coca cola zero",
      "gaseosa cola"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790895067556",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "yogur",
    "name": "Yogur griego natural",
    "brand": "La Serenísima",
    "size": "200 g",
    "price": 1550,
    "group": "yogur",
    "emoji": "🥣",
    "tint": "#eee5f3",
    "img": "779/133/701/0017/front_es.74.200.jpg",
    "category": "Lácteos",
    "aliases": [
      "yogur",
      "yogures",
      "yogur griego"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791337010017",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "manteca",
    "name": "Manteca",
    "brand": "Tonadita",
    "size": "200 g",
    "price": 2650,
    "group": "manteca",
    "emoji": "🧈",
    "tint": "#f3edce",
    "img": "779/806/085/0026/front_es.13.200.jpg",
    "category": "Lácteos",
    "aliases": [
      "manteca",
      "mantecas"
    ],
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7798060850026",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "arroz",
    "name": "Arroz largo fino",
    "brand": "Gallo",
    "size": "1 kg",
    "price": 2300,
    "category": "Almacén",
    "aliases": [
      "arroz",
      "arrozes",
      "arroz blanco",
      "arroz largo fino"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "fideos",
    "name": "Fideos spaghetti",
    "brand": "Matarazzo",
    "size": "500 g",
    "price": 1850,
    "category": "Almacén",
    "aliases": [
      "fideos",
      "spaghetti",
      "spaghettis",
      "spaguetis",
      "fideos secos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "tirabuzon",
    "name": "Fideos tirabuzón",
    "brand": "Don Vicente",
    "size": "500 g",
    "price": 2450,
    "category": "Almacén",
    "aliases": [
      "tirabuzon",
      "tirabuzones",
      "fideos tirabuzon"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "harina",
    "name": "Harina de trigo 000",
    "brand": "Pureza",
    "size": "1 kg",
    "price": 1650,
    "category": "Almacén",
    "aliases": [
      "harina",
      "harinas",
      "harina 000",
      "harina de trigo"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "harina2",
    "name": "Harina leudante",
    "brand": "Morixe",
    "size": "1 kg",
    "price": 1850,
    "category": "Almacén",
    "aliases": [
      "harina leudante",
      "harina preparada"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790199000051",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "aceite",
    "name": "Aceite de girasol",
    "brand": "Cocinero",
    "size": "900 ml",
    "price": 3450,
    "category": "Almacén",
    "aliases": [
      "aceite",
      "aceites",
      "aceite de girasol"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "oliva",
    "name": "Aceite de oliva",
    "brand": "Zuelo",
    "size": "500 ml",
    "price": 9200,
    "category": "Almacén",
    "aliases": [
      "aceite de oliva",
      "oliva",
      "olivas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "sal",
    "name": "Sal fina",
    "brand": "Celusal",
    "size": "500 g",
    "price": 1050,
    "category": "Almacén",
    "aliases": [
      "sal",
      "sal fina"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "puretom",
    "name": "Purée de tomate",
    "brand": "Arcor",
    "size": "520 g",
    "price": 1250,
    "category": "Almacén",
    "aliases": [
      "pure de tomate",
      "tomate triturado",
      "salsa de tomate"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580138868",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "lentejas",
    "name": "Lentejas secas",
    "brand": "Gallo",
    "size": "400 g",
    "price": 1950,
    "category": "Almacén",
    "aliases": [
      "lenteja",
      "lentejas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/8410069019028",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "garbanzos",
    "name": "Garbanzos secos",
    "brand": "Gallo",
    "size": "400 g",
    "price": 2100,
    "category": "Almacén",
    "aliases": [
      "garbanzo",
      "garbanzos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/8410069019059",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "atun",
    "name": "Atún al natural",
    "brand": "La Campagnola",
    "size": "170 g",
    "price": 3650,
    "category": "Almacén",
    "aliases": [
      "atun",
      "atunes",
      "atun al natural"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580131364",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "arvejas",
    "name": "Arvejas en lata",
    "brand": "Arcor",
    "size": "300 g",
    "price": 1450,
    "category": "Almacén",
    "aliases": [
      "arveja",
      "arvejas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580132392",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "galletitas",
    "name": "Galletitas de agua",
    "brand": "Traviata",
    "size": "300 g",
    "price": 2050,
    "category": "Almacén",
    "aliases": [
      "galletitas",
      "galletitas de agua",
      "traviata",
      "traviatas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "pan",
    "name": "Pan lactal blanco",
    "brand": "Fargo",
    "size": "500 g",
    "price": 3100,
    "category": "Almacén",
    "aliases": [
      "pan",
      "pan lactal",
      "pan de molde"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "avena",
    "name": "Avena arrollada",
    "brand": "Quaker",
    "size": "400 g",
    "price": 2600,
    "category": "Almacén",
    "aliases": [
      "avena",
      "avenas",
      "avena arrollada"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "cafe",
    "name": "Café molido",
    "brand": "Cabrales",
    "size": "250 g",
    "price": 6800,
    "category": "Almacén",
    "aliases": [
      "cafe",
      "cafes",
      "cafe molido"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790550022234",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "cacao",
    "name": "Cacao en polvo",
    "brand": "Nesquik",
    "size": "360 g",
    "price": 4100,
    "category": "Almacén",
    "aliases": [
      "cacao",
      "cacaos",
      "nesquik",
      "nesquikes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/3033710065967",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "marmelada",
    "name": "Mermelada de frutilla",
    "brand": "BC",
    "size": "454 g",
    "price": 3250,
    "category": "Almacén",
    "aliases": [
      "mermelada",
      "mermeladas",
      "mermelada de frutilla"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "dulce",
    "name": "Dulce de leche",
    "brand": "La Serenísima",
    "size": "400 g",
    "price": 3800,
    "category": "Almacén",
    "aliases": [
      "dulce de leche"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "queso",
    "name": "Queso cremoso",
    "brand": "La Serenísima",
    "size": "500 g",
    "price": 6200,
    "category": "Almacén",
    "aliases": [
      "queso",
      "quesos",
      "queso cremoso"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791337061507",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "huevos",
    "name": "Huevos de gallina",
    "brand": "Maple",
    "size": "12 unidades",
    "price": 4200,
    "category": "Almacén",
    "aliases": [
      "huevo",
      "huevos",
      "docena de huevos",
      "maple de huevos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "detergente",
    "name": "Detergente para platos",
    "brand": "Magistral",
    "size": "750 ml",
    "price": 3100,
    "category": "Limpieza",
    "aliases": [
      "detergente",
      "detergentes",
      "detergente para platos",
      "liquido para platos"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "lavandina",
    "name": "Lavandina clásica",
    "brand": "Ayudín",
    "size": "1 L",
    "price": 1700,
    "category": "Limpieza",
    "aliases": [
      "lavandina",
      "lavandinas",
      "lejia",
      "lejias",
      "cloro liquido"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "jabonropa",
    "name": "Jabón líquido para ropa",
    "brand": "Ala",
    "size": "800 ml",
    "price": 5300,
    "category": "Limpieza",
    "aliases": [
      "jabon liquido",
      "jabon para ropa",
      "detergente para ropa",
      "detergente liquido para ropa"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "suavizante",
    "name": "Suavizante de ropa",
    "brand": "Vivere",
    "size": "900 ml",
    "price": 3900,
    "category": "Limpieza",
    "aliases": [
      "suavizante",
      "suavizantes",
      "suavizante de ropa"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "jabonbarra",
    "name": "Jabón blanco",
    "brand": "Federal",
    "size": "200 g",
    "price": 1200,
    "category": "Limpieza",
    "aliases": [
      "jabon blanco",
      "jabon en barra"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "papel",
    "name": "Papel higiénico",
    "brand": "Higienol",
    "size": "4 rollos",
    "price": 3200,
    "category": "Limpieza",
    "aliases": [
      "papel higienico",
      "papel de baño"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "rollo",
    "name": "Rollo de cocina",
    "brand": "Sussex",
    "size": "3 rollos",
    "price": 2800,
    "category": "Limpieza",
    "aliases": [
      "rollo de cocina",
      "rollos de cocina",
      "papel cocina"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Roll_of_Paper_Towels.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "esponja",
    "name": "Esponja de cocina",
    "brand": "Genérica",
    "size": "2 unidades",
    "price": 1100,
    "category": "Limpieza",
    "aliases": [
      "esponja",
      "esponjas"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "bolsa",
    "name": "Bolsas de residuos",
    "brand": "Genérica",
    "size": "10 unidades",
    "price": 1850,
    "category": "Limpieza",
    "aliases": [
      "bolsa de residuos",
      "bolsas de basura",
      "bolsas de residuos"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Black_garbage_bag.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "limpiador",
    "name": "Limpiador de pisos",
    "brand": "Poett",
    "size": "900 ml",
    "price": 2700,
    "category": "Limpieza",
    "aliases": [
      "limpiador de pisos",
      "limpiador",
      "limpiadores",
      "desinfectante",
      "desinfectantes"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "tomate",
    "name": "Tomate redondo",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2400,
    "category": "Verdulería",
    "aliases": [
      "tomate",
      "tomates",
      "tomate redondo"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Tomato_je.jpg",
    "credit": "Softeis · CC BY-SA 3.0",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "lechuga",
    "name": "Lechuga fresca",
    "brand": "A granel",
    "size": "1 planta",
    "price": 1700,
    "category": "Verdulería",
    "aliases": [
      "lechuga",
      "lechugas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Iceberg_lettuce_in_SB.jpg",
    "credit": "en:User:Geographer · CC BY 1.0",
    "weighted": false
  },
  {
    "id": "cebolla",
    "name": "Cebolla común",
    "brand": "A granel",
    "size": "1 kg",
    "price": 1500,
    "category": "Verdulería",
    "aliases": [
      "cebolla",
      "cebollas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Mixed_onions.jpg",
    "credit": "Colin · CC BY-SA 3.0",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "papa",
    "name": "Papa blanca",
    "brand": "A granel",
    "size": "1 kg",
    "price": 1600,
    "category": "Verdulería",
    "aliases": [
      "papa",
      "papas",
      "patata",
      "patatas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Patates.jpg",
    "credit": "Scott Bauer, USDA ARS · Public domain",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "zanahoria",
    "name": "Zanahoria",
    "brand": "A granel",
    "size": "1 kg",
    "price": 1450,
    "category": "Verdulería",
    "aliases": [
      "zanahoria",
      "zanahorias"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Vegetable-Carrot-Bundle-wStalks.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "zapallo",
    "name": "Zapallo anco",
    "brand": "A granel",
    "size": "1 kg",
    "price": 1800,
    "category": "Verdulería",
    "aliases": [
      "zapallo",
      "zapallos",
      "zapallo anco",
      "calabaza",
      "calabazas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Cucurbita_moschata_Butternut_2012_G2.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": true
  },
  {
    "id": "morron",
    "name": "Morrón rojo",
    "brand": "A granel",
    "size": "1 kg",
    "price": 3900,
    "category": "Verdulería",
    "aliases": [
      "morron",
      "morrones",
      "pimiento rojo"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Green-Yellow-Red-Pepper-2009.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "ajo",
    "name": "Ajo",
    "brand": "A granel",
    "size": "1 cabeza",
    "price": 850,
    "category": "Verdulería",
    "aliases": [
      "ajo",
      "ajos"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Garlic_bulbs_and_cloves.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "banana",
    "name": "Banana",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2100,
    "category": "Verdulería",
    "aliases": [
      "banana",
      "bananas",
      "platano",
      "platanos"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "manzana",
    "name": "Manzana roja",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2600,
    "category": "Verdulería",
    "aliases": [
      "manzana",
      "manzanas",
      "manzana roja"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Pink_lady_and_cross_section.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "naranja",
    "name": "Naranja",
    "brand": "A granel",
    "size": "1 kg",
    "price": 1900,
    "category": "Verdulería",
    "aliases": [
      "naranja",
      "naranjas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "limon",
    "name": "Limón",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2200,
    "category": "Verdulería",
    "aliases": [
      "limon",
      "limones"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "pera",
    "name": "Pera",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2900,
    "category": "Verdulería",
    "aliases": [
      "pera",
      "peras"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Pear_fruit_in_illorin.jpg",
    "credit": "Eunice Ameh · CC0",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "agua",
    "name": "Agua mineral sin gas",
    "brand": "Villavicencio",
    "size": "1,5 L",
    "price": 1450,
    "category": "Bebidas",
    "aliases": [
      "agua",
      "aguas",
      "agua mineral",
      "agua sin gas"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790315000422",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "aguagas",
    "name": "Agua mineral con gas",
    "brand": "Villavicencio",
    "size": "1,5 L",
    "price": 1550,
    "category": "Bebidas",
    "aliases": [
      "agua con gas",
      "agua gasificada"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "sprite",
    "name": "Gaseosa lima limón",
    "brand": "Sprite",
    "size": "1,5 L",
    "price": 2350,
    "category": "Bebidas",
    "aliases": [
      "sprite",
      "sprites",
      "gaseosa lima limon"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "fanta",
    "name": "Gaseosa naranja",
    "brand": "Fanta",
    "size": "1,5 L",
    "price": 2350,
    "category": "Bebidas",
    "aliases": [
      "fanta",
      "fantas",
      "gaseosa naranja"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "jugo",
    "name": "Jugo de naranja",
    "brand": "Cepita",
    "size": "1 L",
    "price": 2450,
    "category": "Bebidas",
    "aliases": [
      "jugo",
      "jugos",
      "zumo",
      "zumos",
      "jugo de naranja"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790895648267",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "cerveza",
    "name": "Cerveza rubia",
    "brand": "Quilmes",
    "size": "1 L",
    "price": 3700,
    "category": "Bebidas",
    "aliases": [
      "cerveza",
      "cervezas",
      "quilmes"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792798007387",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "vino",
    "name": "Vino tinto Malbec",
    "brand": "C Las Perdices",
    "size": "750 ml",
    "price": 8800,
    "category": "Bebidas",
    "aliases": [
      "vino",
      "vinos",
      "vino tinto",
      "malbec",
      "malbeces"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "te",
    "name": "Té negro",
    "brand": "Taragüi",
    "size": "20 saquitos",
    "price": 2050,
    "category": "Bebidas",
    "aliases": [
      "te",
      "te negro",
      "saquitos de te"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790387013344",
    "credit": "Open Food Facts contributors · CC BY-SA",
    "weighted": false
  },
  {
    "id": "vainilla",
    "name": "Helado de vainilla",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6500,
    "category": "Helados",
    "aliases": [
      "helado de vainilla",
      "helado vainilla"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "chocolate",
    "name": "Helado de chocolate",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6800,
    "category": "Helados",
    "aliases": [
      "helado de chocolate",
      "helado chocolate"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "dulcegran",
    "name": "Helado de dulce de leche",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6900,
    "category": "Helados",
    "aliases": [
      "helado de dulce de leche",
      "helado dulce de leche"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "frutilla",
    "name": "Helado de frutilla",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6600,
    "category": "Helados",
    "aliases": [
      "helado de frutilla",
      "helado frutilla"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Strawberry_ice_cream_cone_(5076899310).jpg",
    "credit": "TheCulinaryGeek from Chicago, USA · CC BY 2.0",
    "weighted": false
  },
  {
    "id": "limonhel",
    "name": "Helado de limón",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6200,
    "category": "Helados",
    "aliases": [
      "helado de limon",
      "helado limon"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "tramontana",
    "name": "Helado granizado",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6900,
    "category": "Helados",
    "aliases": [
      "helado granizado",
      "helado de granizado"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "heladochoco",
    "name": "Bombón helado de chocolate",
    "brand": "Artesanal",
    "size": "1 unidad",
    "price": 1800,
    "category": "Helados",
    "aliases": [
      "bombon helado",
      "palito de chocolate"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Artisanal_chocolate_coated_ice_cream_bar_01.jpg",
    "credit": "Sinikka Halme · CC BY-SA 4.0",
    "weighted": false
  },
  {
    "id": "picada",
    "name": "Carne picada vacuna",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 9800,
    "category": "Carnicería",
    "aliases": [
      "carne picada",
      "picada vacuna",
      "picada",
      "picadas",
      "molida",
      "molidas",
      "carne molida"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "milanesa",
    "name": "Nalga para milanesas",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 12500,
    "category": "Carnicería",
    "aliases": [
      "milanesa",
      "milanesas",
      "mil anesas",
      "nalga",
      "nalgas",
      "milanesa de carne",
      "milanesas de carne",
      "bifes para milanesa",
      "nalga para milanesas"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "asado",
    "name": "Asado de tira",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 11500,
    "category": "Carnicería",
    "aliases": [
      "asado",
      "asados",
      "asado de tira"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "vacio",
    "name": "Vacío vacuno",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 13900,
    "category": "Carnicería",
    "aliases": [
      "vacio",
      "vacios",
      "vacio vacuno"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "pollo",
    "name": "Pollo entero",
    "brand": "Granja",
    "size": "1 kg",
    "price": 4800,
    "category": "Carnicería",
    "aliases": [
      "pollo",
      "pollos",
      "pollo entero"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Fresh_Raw_Chicken_and_Feet_Displayed.jpg",
    "credit": "PAULIX04 · CC BY-SA 4.0",
    "weighted": true
  },
  {
    "id": "pechuga",
    "name": "Pechuga de pollo",
    "brand": "Granja",
    "size": "1 kg",
    "price": 8900,
    "category": "Carnicería",
    "aliases": [
      "pechuga",
      "pechugas",
      "pechuga de pollo",
      "filet de pollo",
      "filetes de pollo"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "cerdo",
    "name": "Bondiola de cerdo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 9200,
    "category": "Carnicería",
    "aliases": [
      "bondiola",
      "bondiolas",
      "bondiola de cerdo",
      "cerdo",
      "cerdos"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "chorizo",
    "name": "Chorizo fresco",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 7800,
    "category": "Carnicería",
    "aliases": [
      "chorizo",
      "chorizos"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "hamburguesa",
    "name": "Hamburguesas vacunas",
    "brand": "Carnicería",
    "size": "4 unidades",
    "price": 5300,
    "category": "Carnicería",
    "aliases": [
      "hamburguesa",
      "hamburguesas"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "polenta",
    "name": "Polenta",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1550,
    "category": "Almacén",
    "aliases": [
      "polenta",
      "polentas",
      "harina de maiz"
    ],
    "emoji": "🌽",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "purepapa",
    "name": "Puré instantáneo",
    "brand": "Genérico",
    "size": "125 g",
    "price": 2100,
    "category": "Almacén",
    "aliases": [
      "pure instantaneo",
      "pure de papa"
    ],
    "emoji": "🥔",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "maizlata",
    "name": "Choclo en lata",
    "brand": "Genérico",
    "size": "300 g",
    "price": 1600,
    "category": "Almacén",
    "aliases": [
      "choclo en lata",
      "maiz en lata",
      "choclo",
      "choclos"
    ],
    "emoji": "🌽",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "porotos",
    "name": "Porotos secos",
    "brand": "Genérico",
    "size": "500 g",
    "price": 2400,
    "category": "Almacén",
    "aliases": [
      "porotos",
      "poroto",
      "alubias"
    ],
    "emoji": "🫘",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "quinoa",
    "name": "Quinoa",
    "brand": "Genérico",
    "size": "500 g",
    "price": 3900,
    "category": "Almacén",
    "aliases": [
      "quinoa",
      "quinoas"
    ],
    "emoji": "🌾",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "arvejaseca",
    "name": "Arvejas secas",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1950,
    "category": "Almacén",
    "aliases": [
      "arvejas secas",
      "arveja seca"
    ],
    "emoji": "🫘",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "salgruesa",
    "name": "Sal gruesa",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1350,
    "category": "Almacén",
    "aliases": [
      "sal gruesa",
      "sal parrillera"
    ],
    "emoji": "🧂",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "pimienta",
    "name": "Pimienta negra",
    "brand": "Genérico",
    "size": "50 g",
    "price": 1850,
    "category": "Almacén",
    "aliases": [
      "pimienta",
      "pimientas",
      "pimienta negra"
    ],
    "emoji": "🧂",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "oregano",
    "name": "Orégano",
    "brand": "Genérico",
    "size": "25 g",
    "price": 1250,
    "category": "Almacén",
    "aliases": [
      "oregano",
      "oreganos"
    ],
    "emoji": "🌿",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "pimenton",
    "name": "Pimentón dulce",
    "brand": "Genérico",
    "size": "50 g",
    "price": 1650,
    "category": "Almacén",
    "aliases": [
      "pimenton",
      "pimentones",
      "pimenton dulce"
    ],
    "emoji": "🌶️",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "vinagre",
    "name": "Vinagre de alcohol",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 1550,
    "category": "Almacén",
    "aliases": [
      "vinagre",
      "vinagres",
      "vinagre de alcohol"
    ],
    "emoji": "🍶",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "aceto",
    "name": "Aceto balsámico",
    "brand": "Genérico",
    "size": "250 ml",
    "price": 3500,
    "category": "Almacén",
    "aliases": [
      "aceto",
      "acetos",
      "aceto balsamico"
    ],
    "emoji": "🍶",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "mayonesa",
    "name": "Mayonesa",
    "brand": "Genérico",
    "size": "500 g",
    "price": 2450,
    "category": "Almacén",
    "aliases": [
      "mayonesa",
      "mayonesas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Mayonnaise_(1).jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "ketchup",
    "name": "Kétchup",
    "brand": "Genérico",
    "size": "500 g",
    "price": 2350,
    "category": "Almacén",
    "aliases": [
      "ketchup",
      "ketchupes",
      "catsup",
      "catsupes"
    ],
    "emoji": "🍅",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "mostaza",
    "name": "Mostaza",
    "brand": "Genérico",
    "size": "250 g",
    "price": 1950,
    "category": "Almacén",
    "aliases": [
      "mostaza",
      "mostazas"
    ],
    "emoji": "🌭",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "vinagreta",
    "name": "Salsa de soja",
    "brand": "Genérico",
    "size": "250 ml",
    "price": 2700,
    "category": "Almacén",
    "aliases": [
      "salsa de soja",
      "soja liquida"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Soy_sauce_2.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "tomatelata",
    "name": "Tomates en lata",
    "brand": "Genérico",
    "size": "400 g",
    "price": 1850,
    "category": "Almacén",
    "aliases": [
      "tomates en lata",
      "tomate en lata",
      "tomate perita en lata"
    ],
    "emoji": "🍅",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "salsa",
    "name": "Salsa lista para pasta",
    "brand": "Genérico",
    "size": "340 g",
    "price": 2300,
    "category": "Almacén",
    "aliases": [
      "salsa para fideos",
      "salsa para pasta"
    ],
    "emoji": "🍝",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "levadura",
    "name": "Levadura seca",
    "brand": "Genérico",
    "size": "10 g",
    "price": 1150,
    "category": "Almacén",
    "aliases": [
      "levadura",
      "levaduras",
      "levadura seca"
    ],
    "emoji": "🥖",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "maicenita",
    "name": "Almidón de maíz",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1950,
    "category": "Almacén",
    "aliases": [
      "maicena",
      "maicenas",
      "almidon de maiz"
    ],
    "emoji": "🌽",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "azucarimp",
    "name": "Azúcar impalpable",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1750,
    "category": "Almacén",
    "aliases": [
      "azucar impalpable"
    ],
    "emoji": "🛍️",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "miel",
    "name": "Miel",
    "brand": "Genérico",
    "size": "500 g",
    "price": 4800,
    "category": "Almacén",
    "aliases": [
      "miel",
      "mieles"
    ],
    "emoji": "🍯",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "dulcemem",
    "name": "Dulce de membrillo",
    "brand": "Genérico",
    "size": "500 g",
    "price": 3200,
    "category": "Almacén",
    "aliases": [
      "membrillo",
      "membrillos",
      "dulce de membrillo"
    ],
    "emoji": "🍮",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "granola",
    "name": "Granola",
    "brand": "Genérico",
    "size": "400 g",
    "price": 4100,
    "category": "Almacén",
    "aliases": [
      "granola",
      "granolas"
    ],
    "emoji": "🥣",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "cereal",
    "name": "Cereal de maíz",
    "brand": "Genérico",
    "size": "300 g",
    "price": 3500,
    "category": "Almacén",
    "aliases": [
      "cereales",
      "cereal de maiz"
    ],
    "emoji": "🥣",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "mani",
    "name": "Maní tostado",
    "brand": "Genérico",
    "size": "250 g",
    "price": 2400,
    "category": "Almacén",
    "aliases": [
      "mani",
      "manis",
      "mani tostado"
    ],
    "emoji": "🥜",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "almendras",
    "name": "Almendras",
    "brand": "Genérico",
    "size": "250 g",
    "price": 5100,
    "category": "Almacén",
    "aliases": [
      "almendras",
      "almendra"
    ],
    "emoji": "🌰",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "pasas",
    "name": "Pasas de uva",
    "brand": "Genérico",
    "size": "250 g",
    "price": 2350,
    "category": "Almacén",
    "aliases": [
      "pasas",
      "pasas de uva"
    ],
    "emoji": "🍇",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "coco",
    "name": "Coco rallado",
    "brand": "Genérico",
    "size": "100 g",
    "price": 1800,
    "category": "Almacén",
    "aliases": [
      "coco rallado"
    ],
    "emoji": "🥥",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "semillas",
    "name": "Semillas de chía",
    "brand": "Genérico",
    "size": "250 g",
    "price": 2300,
    "category": "Almacén",
    "aliases": [
      "chia",
      "chias",
      "semillas de chia"
    ],
    "emoji": "🌱",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "aceitunas",
    "name": "Aceitunas verdes",
    "brand": "Genérico",
    "size": "250 g",
    "price": 3400,
    "category": "Almacén",
    "aliases": [
      "aceitunas",
      "aceituna verde"
    ],
    "emoji": "🫒",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "atunaceite",
    "name": "Atún en aceite",
    "brand": "Genérico",
    "size": "170 g",
    "price": 3800,
    "category": "Almacén",
    "aliases": [
      "atun en aceite"
    ],
    "emoji": "🐟",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "sardina",
    "name": "Sardinas en lata",
    "brand": "Genérico",
    "size": "125 g",
    "price": 2900,
    "category": "Almacén",
    "aliases": [
      "sardina",
      "sardinas"
    ],
    "emoji": "🐟",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "purezap",
    "name": "Puré de zapallo",
    "brand": "Genérico",
    "size": "400 g",
    "price": 2000,
    "category": "Almacén",
    "aliases": [
      "pure de zapallo"
    ],
    "emoji": "🎃",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "galledulce",
    "name": "Galletitas dulces",
    "brand": "Genérico",
    "size": "250 g",
    "price": 2400,
    "category": "Almacén",
    "aliases": [
      "galletitas dulces",
      "galletas dulces"
    ],
    "emoji": "🍪",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "tostadas",
    "name": "Tostadas de pan",
    "brand": "Genérico",
    "size": "200 g",
    "price": 2200,
    "category": "Almacén",
    "aliases": [
      "tostadas",
      "pan tostado"
    ],
    "emoji": "🍞",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "galletarroz",
    "name": "Galletas de arroz",
    "brand": "Genérico",
    "size": "100 g",
    "price": 1750,
    "category": "Almacén",
    "aliases": [
      "galletas de arroz",
      "galletitas de arroz"
    ],
    "emoji": "🍘",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "cafeinst",
    "name": "Café instantáneo",
    "brand": "Genérico",
    "size": "100 g",
    "price": 5600,
    "category": "Almacén",
    "aliases": [
      "cafe instantaneo",
      "cafe soluble"
    ],
    "emoji": "☕",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "yerbcomp",
    "name": "Yerba compuesta",
    "brand": "Genérico",
    "size": "500 g",
    "price": 3700,
    "category": "Almacén",
    "aliases": [
      "yerba compuesta",
      "yerba con hierbas"
    ],
    "emoji": "🧉",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "matecoc",
    "name": "Mate cocido",
    "brand": "Genérico",
    "size": "25 saquitos",
    "price": 1900,
    "category": "Almacén",
    "aliases": [
      "mate cocido"
    ],
    "emoji": "🧉",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "choco",
    "name": "Chocolate en barra",
    "brand": "Genérico",
    "size": "150 g",
    "price": 2850,
    "category": "Almacén",
    "aliases": [
      "chocolate en barra",
      "chocolate para taza"
    ],
    "emoji": "🍫",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "flauta",
    "name": "Pan francés",
    "brand": "Genérico",
    "size": "1 kg",
    "price": 2800,
    "category": "Almacén",
    "aliases": [
      "pan frances",
      "flauta",
      "flautas",
      "pan comun"
    ],
    "emoji": "🥖",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Baguettes,_Paris,_France_-_panoramio.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "prepizza",
    "name": "Prepizza",
    "brand": "Genérico",
    "size": "2 unidades",
    "price": 2500,
    "category": "Almacén",
    "aliases": [
      "prepizza",
      "prepizzas",
      "pre pizzas"
    ],
    "emoji": "🍕",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "crema",
    "name": "Crema de leche",
    "brand": "Genérico",
    "size": "200 ml",
    "price": 2650,
    "category": "Lácteos",
    "aliases": [
      "crema de leche",
      "crema para cocinar"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "ricota",
    "name": "Ricota",
    "brand": "Genérico",
    "size": "500 g",
    "price": 3800,
    "category": "Lácteos",
    "aliases": [
      "ricota",
      "ricotas"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "mozza",
    "name": "Mozzarella",
    "brand": "Genérico",
    "size": "500 g",
    "price": 6900,
    "category": "Lácteos",
    "aliases": [
      "muzarella",
      "muzarellas",
      "mozzarella",
      "mozzarellas",
      "muza",
      "muzas"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "reggianito",
    "name": "Queso rallado",
    "brand": "Genérico",
    "size": "150 g",
    "price": 3200,
    "category": "Lácteos",
    "aliases": [
      "queso rallado",
      "reggianito",
      "reggianitos"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "fetaqueso",
    "name": "Queso en fetas",
    "brand": "Genérico",
    "size": "250 g",
    "price": 4100,
    "category": "Lácteos",
    "aliases": [
      "queso en fetas",
      "queso para sandwich"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "portsalute",
    "name": "Queso port salut",
    "brand": "Genérico",
    "size": "500 g",
    "price": 6700,
    "category": "Lácteos",
    "aliases": [
      "port salut",
      "queso port salut"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "yogurbeb",
    "name": "Yogur bebible",
    "brand": "Genérico",
    "size": "1 L",
    "price": 2100,
    "category": "Lácteos",
    "aliases": [
      "yogur bebible",
      "yo gurt bebible"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "lechepolvo",
    "name": "Leche en polvo",
    "brand": "Genérico",
    "size": "800 g",
    "price": 6900,
    "category": "Lácteos",
    "aliases": [
      "leche en polvo"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "lechealm",
    "name": "Bebida de almendras",
    "brand": "Genérico",
    "size": "1 L",
    "price": 4200,
    "category": "Lácteos",
    "aliases": [
      "leche de almendras",
      "bebida de almendras"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "quesount",
    "name": "Queso untable",
    "brand": "Genérico",
    "size": "300 g",
    "price": 2600,
    "category": "Lácteos",
    "aliases": [
      "queso untable",
      "queso crema"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "postre",
    "name": "Postre de chocolate",
    "brand": "Genérico",
    "size": "120 g",
    "price": 1350,
    "category": "Lácteos",
    "aliases": [
      "postre de chocolate",
      "postre chocolate"
    ],
    "emoji": "🍮",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "escolares",
    "name": "Lavaplatos en barra",
    "brand": "Genérico",
    "size": "200 g",
    "price": 1450,
    "category": "Limpieza",
    "aliases": [
      "jabon para platos",
      "pan de jabon"
    ],
    "emoji": "🧼",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "cloro",
    "name": "Lavandina en gel",
    "brand": "Genérico",
    "size": "700 ml",
    "price": 2400,
    "category": "Limpieza",
    "aliases": [
      "lavandina en gel"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "lavarropas",
    "name": "Jabón en polvo",
    "brand": "Genérico",
    "size": "800 g",
    "price": 4600,
    "category": "Limpieza",
    "aliases": [
      "jabon en polvo",
      "detergente en polvo",
      "lavarropas"
    ],
    "emoji": "🧺",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "quitamanchas",
    "name": "Quitamanchas",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 3800,
    "category": "Limpieza",
    "aliases": [
      "quitamanchas",
      "quita manchas"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "limpiavidrios",
    "name": "Limpiavidrios",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 2500,
    "category": "Limpieza",
    "aliases": [
      "limpiavidrios",
      "limpia vidrios"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "banio",
    "name": "Limpiador de baño",
    "brand": "Genérico",
    "size": "750 ml",
    "price": 2700,
    "category": "Limpieza",
    "aliases": [
      "limpiador de baño",
      "limpiador de inodoro"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "desodorante",
    "name": "Desodorante de ambientes",
    "brand": "Genérico",
    "size": "360 ml",
    "price": 3200,
    "category": "Limpieza",
    "aliases": [
      "desodorante de ambientes",
      "aromatizante",
      "aromatizantes"
    ],
    "emoji": "🌸",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "guantes",
    "name": "Guantes de limpieza",
    "brand": "Genérico",
    "size": "1 par",
    "price": 2200,
    "category": "Limpieza",
    "aliases": [
      "guantes",
      "guantes de limpieza"
    ],
    "emoji": "🧤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "trapo",
    "name": "Trapo de piso",
    "brand": "Genérico",
    "size": "1 unidad",
    "price": 2450,
    "category": "Limpieza",
    "aliases": [
      "trapo de piso",
      "rejilla",
      "rejillas"
    ],
    "emoji": "🧹",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "escoba",
    "name": "Escoba",
    "brand": "Genérico",
    "size": "1 unidad",
    "price": 3900,
    "category": "Limpieza",
    "aliases": [
      "escoba",
      "escobas",
      "escobillon",
      "escobillones"
    ],
    "emoji": "🧹",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "secador",
    "name": "Secador de piso",
    "brand": "Genérico",
    "size": "1 unidad",
    "price": 4400,
    "category": "Limpieza",
    "aliases": [
      "secador de piso"
    ],
    "emoji": "🧹",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "servilleta",
    "name": "Servilletas de papel",
    "brand": "Genérico",
    "size": "80 unidades",
    "price": 1650,
    "category": "Limpieza",
    "aliases": [
      "servilletas",
      "servilletas de papel"
    ],
    "emoji": "🧻",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "jabonmanos",
    "name": "Jabón líquido de manos",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 2800,
    "category": "Limpieza",
    "aliases": [
      "jabon de manos",
      "jabon liquido de manos"
    ],
    "emoji": "🧼",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "alcohol",
    "name": "Alcohol al 70%",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 2650,
    "category": "Limpieza",
    "aliases": [
      "alcohol al 70",
      "alcohol liquido"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "batata",
    "name": "Batata",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2100,
    "category": "Verdulería",
    "aliases": [
      "batata",
      "batatas",
      "boniato",
      "boniatos"
    ],
    "emoji": "🍠",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "berenjena",
    "name": "Berenjena",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2350,
    "category": "Verdulería",
    "aliases": [
      "berenjena",
      "berenjenas"
    ],
    "emoji": "🍆",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "zapallito",
    "name": "Zapallito verde",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2300,
    "category": "Verdulería",
    "aliases": [
      "zapallito",
      "zapallitos",
      "zapallito verde"
    ],
    "emoji": "🥒",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "zucchini",
    "name": "Zucchini",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2500,
    "category": "Verdulería",
    "aliases": [
      "zucchini",
      "zucchinis",
      "calabacin",
      "calabacines"
    ],
    "emoji": "🥒",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "brocoli",
    "name": "Brócoli",
    "brand": "A granel",
    "size": "1 unidad",
    "price": 2900,
    "category": "Verdulería",
    "aliases": [
      "brocoli",
      "brocolis"
    ],
    "emoji": "🥦",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Broccoli_and_cross_section_edit.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "coliflor",
    "name": "Coliflor",
    "brand": "A granel",
    "size": "1 unidad",
    "price": 3200,
    "category": "Verdulería",
    "aliases": [
      "coliflor",
      "coliflores"
    ],
    "emoji": "🥦",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "acelga",
    "name": "Acelga",
    "brand": "A granel",
    "size": "1 atado",
    "price": 1800,
    "category": "Verdulería",
    "aliases": [
      "acelga",
      "acelgas",
      "atado de acelga"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "espinaca",
    "name": "Espinaca",
    "brand": "A granel",
    "size": "1 atado",
    "price": 1900,
    "category": "Verdulería",
    "aliases": [
      "espinaca",
      "espinacas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Spinacia_oleracea_Spinazie_bloeiend.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "perejil",
    "name": "Perejil",
    "brand": "A granel",
    "size": "1 atado",
    "price": 700,
    "category": "Verdulería",
    "aliases": [
      "perejil",
      "perejiles"
    ],
    "emoji": "🌿",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Petroselinum.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "albahaca",
    "name": "Albahaca",
    "brand": "A granel",
    "size": "1 atado",
    "price": 950,
    "category": "Verdulería",
    "aliases": [
      "albahaca",
      "albahacas"
    ],
    "emoji": "🌿",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Ocimum_basilicum_8zz.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "puerro",
    "name": "Puerro",
    "brand": "A granel",
    "size": "1 atado",
    "price": 1950,
    "category": "Verdulería",
    "aliases": [
      "puerro",
      "puerros"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "apio",
    "name": "Apio",
    "brand": "A granel",
    "size": "1 planta",
    "price": 2100,
    "category": "Verdulería",
    "aliases": [
      "apio",
      "apios"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Celery_1.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false
  },
  {
    "id": "palta",
    "name": "Palta",
    "brand": "A granel",
    "size": "1 kg",
    "price": 5200,
    "category": "Verdulería",
    "aliases": [
      "palta",
      "paltas",
      "aguacate",
      "aguacates"
    ],
    "emoji": "🥑",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "uva",
    "name": "Uva",
    "brand": "A granel",
    "size": "1 kg",
    "price": 4100,
    "category": "Verdulería",
    "aliases": [
      "uva",
      "uvas"
    ],
    "emoji": "🍇",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "frutillafresca",
    "name": "Frutillas frescas",
    "brand": "A granel",
    "size": "1 kg",
    "price": 4600,
    "category": "Verdulería",
    "aliases": [
      "frutilla fresca",
      "frutillas frescas",
      "fresas",
      "frutillas"
    ],
    "emoji": "🍓",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Garden_strawberry_(Fragaria_×_ananassa)_single2.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": true
  },
  {
    "id": "mandarina",
    "name": "Mandarina",
    "brand": "A granel",
    "size": "1 kg",
    "price": 1800,
    "category": "Verdulería",
    "aliases": [
      "mandarina",
      "mandarinas"
    ],
    "emoji": "🍊",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "durazno",
    "name": "Durazno",
    "brand": "A granel",
    "size": "1 kg",
    "price": 3200,
    "category": "Verdulería",
    "aliases": [
      "durazno",
      "duraznos",
      "melocoton",
      "melocotones"
    ],
    "emoji": "🍑",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "kiwi",
    "name": "Kiwi",
    "brand": "A granel",
    "size": "1 kg",
    "price": 3900,
    "category": "Verdulería",
    "aliases": [
      "kiwi",
      "kiwis"
    ],
    "emoji": "🥝",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "melon",
    "name": "Melón",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2800,
    "category": "Verdulería",
    "aliases": [
      "melon",
      "melones"
    ],
    "emoji": "🍈",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "sandia",
    "name": "Sandía",
    "brand": "A granel",
    "size": "1 kg",
    "price": 1700,
    "category": "Verdulería",
    "aliases": [
      "sandia",
      "sandias"
    ],
    "emoji": "🍉",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "pepino",
    "name": "Pepino",
    "brand": "A granel",
    "size": "1 kg",
    "price": 2100,
    "category": "Verdulería",
    "aliases": [
      "pepino",
      "pepinos"
    ],
    "emoji": "🥒",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "choclo",
    "name": "Choclo fresco",
    "brand": "A granel",
    "size": "1 unidad",
    "price": 900,
    "category": "Verdulería",
    "aliases": [
      "choclo fresco",
      "choclos"
    ],
    "emoji": "🌽",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "cilantro",
    "name": "Cilantro",
    "brand": "A granel",
    "size": "1 atado",
    "price": 900,
    "category": "Verdulería",
    "aliases": [
      "cilantro",
      "cilantros"
    ],
    "emoji": "🌿",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "agua500",
    "name": "Agua sin gas chica",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 950,
    "category": "Bebidas",
    "aliases": [
      "agua chica",
      "agua sin gas chica"
    ],
    "emoji": "💧",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "tonica",
    "name": "Agua tónica",
    "brand": "Genérico",
    "size": "1,5 L",
    "price": 2100,
    "category": "Bebidas",
    "aliases": [
      "tonica",
      "tonicas",
      "agua tonica"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "pomelo",
    "name": "Gaseosa de pomelo",
    "brand": "Genérico",
    "size": "1,5 L",
    "price": 2350,
    "category": "Bebidas",
    "aliases": [
      "gaseosa de pomelo",
      "pomelo gaseosa"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "limonada",
    "name": "Limonada",
    "brand": "Genérico",
    "size": "1 L",
    "price": 2500,
    "category": "Bebidas",
    "aliases": [
      "limonada",
      "limonadas"
    ],
    "emoji": "🍋",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "jugomanzana",
    "name": "Jugo de manzana",
    "brand": "Genérico",
    "size": "1 L",
    "price": 2450,
    "category": "Bebidas",
    "aliases": [
      "jugo de manzana"
    ],
    "emoji": "🧃",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "isotonica",
    "name": "Bebida deportiva",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 2200,
    "category": "Bebidas",
    "aliases": [
      "bebida deportiva",
      "isotonica",
      "isotonicas"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "energetica",
    "name": "Bebida energizante",
    "brand": "Genérico",
    "size": "473 ml",
    "price": 2900,
    "category": "Bebidas",
    "aliases": [
      "energizante",
      "energizantes",
      "bebida energetica"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "sidra",
    "name": "Sidra",
    "brand": "Genérico",
    "size": "720 ml",
    "price": 4400,
    "category": "Bebidas",
    "aliases": [
      "sidra",
      "sidras"
    ],
    "emoji": "🍾",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "cervezanegra",
    "name": "Cerveza negra",
    "brand": "Genérico",
    "size": "1 L",
    "price": 3800,
    "category": "Bebidas",
    "aliases": [
      "cerveza negra"
    ],
    "emoji": "🍺",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "vinoblanco",
    "name": "Vino blanco",
    "brand": "Genérico",
    "size": "750 ml",
    "price": 7200,
    "category": "Bebidas",
    "aliases": [
      "vino blanco"
    ],
    "emoji": "🍷",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "fernet",
    "name": "Fernet",
    "brand": "Genérico",
    "size": "750 ml",
    "price": 16500,
    "category": "Bebidas",
    "aliases": [
      "fernet",
      "fernetes"
    ],
    "emoji": "🍾",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "helcopadulce",
    "name": "Helado de crema americana",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6400,
    "category": "Helados",
    "aliases": [
      "helado de crema americana",
      "crema americana"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "helcopist",
    "name": "Helado de pistacho",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 7400,
    "category": "Helados",
    "aliases": [
      "helado de pistacho",
      "pistacho helado"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "helcopalta",
    "name": "Helado de sambayón",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 6900,
    "category": "Helados",
    "aliases": [
      "helado de sambayon",
      "sambayon",
      "sambayones"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "helcoplon",
    "name": "Helado de limón al agua",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 5900,
    "category": "Helados",
    "aliases": [
      "helado al agua"
    ],
    "emoji": "🍧",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "helcopalm",
    "name": "Helado de almendras",
    "brand": "Artesanal",
    "size": "500 g",
    "price": 7200,
    "category": "Helados",
    "aliases": [
      "helado de almendras"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "helcopmix",
    "name": "Helado surtido",
    "brand": "Artesanal",
    "size": "1 kg",
    "price": 7100,
    "category": "Helados",
    "aliases": [
      "helado surtido",
      "helado de varios gustos"
    ],
    "emoji": "🍦",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "palitoagua",
    "name": "Palito de agua",
    "brand": "Artesanal",
    "size": "1 unidad",
    "price": 1200,
    "category": "Helados",
    "aliases": [
      "palito de agua",
      "palitos de agua"
    ],
    "emoji": "🍦",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "cono",
    "name": "Cono helado",
    "brand": "Artesanal",
    "size": "1 unidad",
    "price": 2300,
    "category": "Helados",
    "aliases": [
      "cono helado",
      "cono de helado"
    ],
    "emoji": "🍦",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "helcuc",
    "name": "Cucuruchos de helado",
    "brand": "Artesanal",
    "size": "6 unidades",
    "price": 1800,
    "category": "Helados",
    "aliases": [
      "cucuruchos",
      "cono vacio"
    ],
    "emoji": "🍦",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "suprema",
    "name": "Supremas de pollo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 9800,
    "category": "Carnicería",
    "aliases": [
      "suprema",
      "supremas",
      "supremas de pollo"
    ],
    "emoji": "🍗",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "muslo",
    "name": "Pata muslo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 4900,
    "category": "Carnicería",
    "aliases": [
      "pata muslo",
      "patas de pollo",
      "muslos de pollo"
    ],
    "emoji": "🍗",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "alitas",
    "name": "Alitas de pollo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 5200,
    "category": "Carnicería",
    "aliases": [
      "alitas",
      "alas de pollo"
    ],
    "emoji": "🍗",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "carnecuad",
    "name": "Cuadrada",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 12900,
    "category": "Carnicería",
    "aliases": [
      "cuadrada",
      "cuadradas",
      "carne cuadrada"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "bola",
    "name": "Bola de lomo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 12600,
    "category": "Carnicería",
    "aliases": [
      "bola de lomo"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Standing-rib-roast.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": true
  },
  {
    "id": "nalga",
    "name": "Nalga",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 12800,
    "category": "Carnicería",
    "aliases": [
      "nalga",
      "nalgas"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "peceto",
    "name": "Peceto",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 14700,
    "category": "Carnicería",
    "aliases": [
      "peceto",
      "pecetos"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "roast",
    "name": "Roast beef",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 9800,
    "category": "Carnicería",
    "aliases": [
      "roast beef",
      "rosbif",
      "rosbifes"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "aguja",
    "name": "Aguja vacuna",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 9300,
    "category": "Carnicería",
    "aliases": [
      "aguja",
      "agujas",
      "aguja vacuna"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "falda",
    "name": "Falda vacuna",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 8400,
    "category": "Carnicería",
    "aliases": [
      "falda",
      "faldas",
      "falda vacuna"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "tapa",
    "name": "Tapa de asado",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 11200,
    "category": "Carnicería",
    "aliases": [
      "tapa de asado"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "matambre",
    "name": "Matambre",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 15100,
    "category": "Carnicería",
    "aliases": [
      "matambre",
      "matambres"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "costeleta",
    "name": "Costeletas vacunas",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 11400,
    "category": "Carnicería",
    "aliases": [
      "costeleta",
      "costeletas",
      "chuleta vacuna"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "cerdoprime",
    "name": "Carré de cerdo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 7900,
    "category": "Carnicería",
    "aliases": [
      "carre de cerdo",
      "costeleta de cerdo"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "cerdopica",
    "name": "Carne picada de cerdo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 7400,
    "category": "Carnicería",
    "aliases": [
      "carne picada de cerdo"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "morcilla",
    "name": "Morcilla",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 6500,
    "category": "Carnicería",
    "aliases": [
      "morcilla",
      "morcillas"
    ],
    "emoji": "🌭",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true
  },
  {
    "id": "salchicha",
    "name": "Salchichas tipo Viena",
    "brand": "Carnicería",
    "size": "6 unidades",
    "price": 3300,
    "category": "Carnicería",
    "aliases": [
      "salchicha",
      "salchichas"
    ],
    "emoji": "🌭",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false
  },
  {
    "id": "milapollo",
    "name": "Milanesas de pollo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 8500,
    "category": "Carnicería",
    "aliases": [
      "milanesa de pollo",
      "milanesas de pollo"
    ],
    "emoji": "🍗",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": true,
    "hasUnitVariant": true
  },
  {
    "id": "jamon",
    "name": "Jamón cocido",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 13200,
    "category": "Carnicería",
    "aliases": [
      "jamon",
      "jamones",
      "jamon cocido",
      "fetas de jamon"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "salame",
    "name": "Salame",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 16800,
    "category": "Carnicería",
    "aliases": [
      "salame",
      "salames",
      "salamin",
      "salamines",
      "salamin picado fino"
    ],
    "emoji": "🌭",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "morta",
    "name": "Mortadela",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 8500,
    "category": "Carnicería",
    "aliases": [
      "mortadela",
      "mortadelas"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "paleta",
    "name": "Paleta cocida",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 9100,
    "category": "Carnicería",
    "aliases": [
      "paleta cocida",
      "fiambre de paleta"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "tocino",
    "name": "Panceta",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 12500,
    "category": "Carnicería",
    "aliases": [
      "panceta",
      "pancetas",
      "tocino",
      "tocinos"
    ],
    "emoji": "🥓",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "merluza",
    "name": "Filet de merluza",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 9900,
    "category": "Carnicería",
    "aliases": [
      "merluza",
      "merluzas",
      "filet de merluza",
      "filete de merluza"
    ],
    "emoji": "🐟",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "atunfresco",
    "name": "Atún fresco",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 15400,
    "category": "Carnicería",
    "aliases": [
      "atun fresco",
      "atun en filetes"
    ],
    "emoji": "🐟",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "salmon",
    "name": "Salmón fresco",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 24500,
    "category": "Carnicería",
    "aliases": [
      "salmon",
      "salmones",
      "salmon fresco"
    ],
    "emoji": "🐟",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "rabillo",
    "name": "Entraña",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 15700,
    "category": "Carnicería",
    "aliases": [
      "entrana",
      "entranas",
      "entrana vacuna"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "tiradeasado",
    "name": "Tira de asado ancha",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 11900,
    "category": "Carnicería",
    "aliases": [
      "tira de asado ancha",
      "asado ancho"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "hamburguesapollo",
    "name": "Hamburguesas de pollo",
    "brand": "Carnicería",
    "size": "4 unidades",
    "price": 4900,
    "category": "Carnicería",
    "aliases": [
      "hamburguesas de pollo",
      "patys de pollo"
    ],
    "emoji": "🍗",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "chinchulines",
    "name": "Chinchulines",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 7400,
    "category": "Carnicería",
    "aliases": [
      "chinchulines",
      "chinchulin"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "provoleta",
    "name": "Provoleta",
    "brand": "Genérico",
    "size": "400 g",
    "price": 8300,
    "category": "Lácteos",
    "aliases": [
      "provoleta",
      "provoletas",
      "queso provolone"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "tybo",
    "name": "Queso tybo",
    "brand": "Genérico",
    "size": "500 g",
    "price": 7400,
    "category": "Lácteos",
    "aliases": [
      "queso tybo",
      "tybo",
      "tybos"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "parmesano",
    "name": "Queso parmesano",
    "brand": "Genérico",
    "size": "250 g",
    "price": 8700,
    "category": "Lácteos",
    "aliases": [
      "parmesano",
      "parmesanos",
      "queso parmesano"
    ],
    "emoji": "🧀",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "lechechoco",
    "name": "Leche chocolatada",
    "brand": "Genérico",
    "size": "1 L",
    "price": 2850,
    "category": "Lácteos",
    "aliases": [
      "leche chocolatada",
      "chocolatada",
      "chocolatadas"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "flan",
    "name": "Flan",
    "brand": "Genérico",
    "size": "120 g",
    "price": 1450,
    "category": "Lácteos",
    "aliases": [
      "flan",
      "flanes",
      "flancito",
      "flancitos"
    ],
    "emoji": "🍮",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "fetuccini",
    "name": "Tallarines secos",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1900,
    "category": "Almacén",
    "aliases": [
      "tallarines",
      "fetuccini",
      "fetuccinis",
      "fettuccine",
      "fettuccines"
    ],
    "emoji": "🍝",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "mostachol",
    "name": "Mostacholes",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1950,
    "category": "Almacén",
    "aliases": [
      "mostachol",
      "mostacholes",
      "penne",
      "pennes"
    ],
    "emoji": "🍝",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "aceitemezcla",
    "name": "Aceite mezcla",
    "brand": "Genérico",
    "size": "900 ml",
    "price": 3150,
    "category": "Almacén",
    "aliases": [
      "aceite mezcla",
      "aceite de mezcla"
    ],
    "emoji": "🍶",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "arrozintegral",
    "name": "Arroz integral",
    "brand": "Genérico",
    "size": "1 kg",
    "price": 2800,
    "category": "Almacén",
    "aliases": [
      "arroz integral"
    ],
    "emoji": "🌾",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "pureperita",
    "name": "Tomate perita en lata",
    "brand": "Genérico",
    "size": "400 g",
    "price": 1900,
    "category": "Almacén",
    "aliases": [
      "tomate perita en lata",
      "peritas en lata"
    ],
    "emoji": "🍅",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "fideosopa",
    "name": "Fideos para sopa",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1750,
    "category": "Almacén",
    "aliases": [
      "fideos para sopa",
      "municiones",
      "cabello de angel"
    ],
    "emoji": "🍜",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "hamburguesapan",
    "name": "Pan de hamburguesa",
    "brand": "Genérico",
    "size": "4 unidades",
    "price": 2900,
    "category": "Almacén",
    "aliases": [
      "pan de hamburguesa",
      "panes de hamburguesa"
    ],
    "emoji": "🍔",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "panrallado",
    "name": "Pan rallado",
    "brand": "Genérico",
    "size": "500 g",
    "price": 1950,
    "category": "Almacén",
    "aliases": [
      "pan rallado",
      "rebozador",
      "rebozadores"
    ],
    "emoji": "🍞",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "rebozador",
    "name": "Rebozador para milanesas",
    "brand": "Genérico",
    "size": "500 g",
    "price": 2300,
    "category": "Almacén",
    "aliases": [
      "rebozador para milanesas",
      "pan rallado condimentado"
    ],
    "emoji": "🍞",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "bolsitas",
    "name": "Papel film",
    "brand": "Genérico",
    "size": "15 m",
    "price": 2500,
    "category": "Limpieza",
    "aliases": [
      "papel film",
      "film de cocina"
    ],
    "emoji": "🧻",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "aluminio",
    "name": "Papel aluminio",
    "brand": "Genérico",
    "size": "7 m",
    "price": 2900,
    "category": "Limpieza",
    "aliases": [
      "papel aluminio",
      "aluminio de cocina"
    ],
    "emoji": "🧻",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "fibra",
    "name": "Fibra de limpieza",
    "brand": "Genérico",
    "size": "3 unidades",
    "price": 1650,
    "category": "Limpieza",
    "aliases": [
      "fibra de limpieza",
      "virulana",
      "virulanas",
      "lana de acero"
    ],
    "emoji": "🧽",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "desengrasante",
    "name": "Desengrasante",
    "brand": "Genérico",
    "size": "500 ml",
    "price": 3300,
    "category": "Limpieza",
    "aliases": [
      "desengrasante",
      "desengrasantes"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "cerasuelos",
    "name": "Cera para pisos",
    "brand": "Genérico",
    "size": "900 ml",
    "price": 4200,
    "category": "Limpieza",
    "aliases": [
      "cera para pisos",
      "cera de piso"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "panuelos",
    "name": "Pañuelos descartables",
    "brand": "Genérico",
    "size": "10 unidades",
    "price": 1400,
    "category": "Limpieza",
    "aliases": [
      "pañuelos descartables",
      "panuelos de papel"
    ],
    "emoji": "🧻",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "inodoro",
    "name": "Pastilla para inodoro",
    "brand": "Genérico",
    "size": "1 unidad",
    "price": 2100,
    "category": "Limpieza",
    "aliases": [
      "pastilla para inodoro",
      "pastillas de baño"
    ],
    "emoji": "🧼",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "repuesto",
    "name": "Repuesto de mopa",
    "brand": "Genérico",
    "size": "1 unidad",
    "price": 3100,
    "category": "Limpieza",
    "aliases": [
      "repuesto de mopa",
      "mopa",
      "mopas"
    ],
    "emoji": "🧹",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "aguasoda",
    "name": "Soda",
    "brand": "Genérico",
    "size": "1,5 L",
    "price": 1550,
    "category": "Bebidas",
    "aliases": [
      "soda",
      "sodas",
      "agua de soda"
    ],
    "emoji": "💧",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "aguasabor",
    "name": "Agua saborizada",
    "brand": "Genérico",
    "size": "1,5 L",
    "price": 2200,
    "category": "Bebidas",
    "aliases": [
      "agua saborizada",
      "agua de sabor"
    ],
    "emoji": "🧃",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "gaseosalimon",
    "name": "Gaseosa de limón",
    "brand": "Genérico",
    "size": "1,5 L",
    "price": 2400,
    "category": "Bebidas",
    "aliases": [
      "gaseosa de limon",
      "gaseosa lima limon"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "tomatejugo",
    "name": "Jugo de tomate",
    "brand": "Genérico",
    "size": "1 L",
    "price": 2600,
    "category": "Bebidas",
    "aliases": [
      "jugo de tomate"
    ],
    "emoji": "🧃",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "matefrio",
    "name": "Té helado",
    "brand": "Genérico",
    "size": "1 L",
    "price": 2400,
    "category": "Bebidas",
    "aliases": [
      "te helado",
      "iced tea"
    ],
    "emoji": "🧋",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "champan",
    "name": "Espumante",
    "brand": "Genérico",
    "size": "750 ml",
    "price": 8900,
    "category": "Bebidas",
    "aliases": [
      "espumante",
      "espumantes",
      "champagne",
      "champagnes",
      "champan",
      "champanes"
    ],
    "emoji": "🍾",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "ron",
    "name": "Ron",
    "brand": "Genérico",
    "size": "750 ml",
    "price": 12800,
    "category": "Bebidas",
    "aliases": [
      "ron"
    ],
    "emoji": "🍾",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "licuado",
    "name": "Licuado de banana",
    "brand": "Genérico",
    "size": "1 L",
    "price": 3100,
    "category": "Bebidas",
    "aliases": [
      "licuado de banana"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "heloporeo",
    "name": "Helado de crema y galletitas",
    "brand": "Genérico",
    "size": "500 g",
    "price": 7100,
    "category": "Helados",
    "aliases": [
      "helado de crema y galletitas",
      "helado oreo"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "helodulce",
    "name": "Helado de limón y frutilla",
    "brand": "Genérico",
    "size": "500 g",
    "price": 7100,
    "category": "Helados",
    "aliases": [
      "helado de limon y frutilla"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "helosf",
    "name": "Helado sin azúcar",
    "brand": "Genérico",
    "size": "500 g",
    "price": 7600,
    "category": "Helados",
    "aliases": [
      "helado sin azucar"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "helosuper",
    "name": "Helado de super dulce de leche",
    "brand": "Genérico",
    "size": "500 g",
    "price": 7200,
    "category": "Helados",
    "aliases": [
      "helado super dulce de leche"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "helobomba",
    "name": "Bomba helada",
    "brand": "Genérico",
    "size": "1 unidad",
    "price": 2500,
    "category": "Helados",
    "aliases": [
      "bomba helada"
    ],
    "emoji": "🍦",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": false
  },
  {
    "id": "colraba",
    "name": "Colita de cuadril",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 14800,
    "category": "Carnicería",
    "aliases": [
      "colita de cuadril"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "cuadril",
    "name": "Cuadril",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 13900,
    "category": "Carnicería",
    "aliases": [
      "cuadril",
      "cuadriles"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "entrana2",
    "name": "Entraña fina",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 16200,
    "category": "Carnicería",
    "aliases": [
      "entrana fina"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "churrasco",
    "name": "Churrascos",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 13000,
    "category": "Carnicería",
    "aliases": [
      "churrasco",
      "churrascos"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "costillas",
    "name": "Costillas de cerdo",
    "brand": "Carnicería",
    "size": "1 kg",
    "price": 8200,
    "category": "Carnicería",
    "aliases": [
      "costillas de cerdo",
      "costillas porcinas"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "weighted": true
  },
  {
    "id": "lecheenteralaserenisima",
    "name": "Leche entera",
    "brand": "La Serenísima",
    "category": "Lácteos",
    "size": "1 L",
    "price": 1850,
    "aliases": [
      "leche entera",
      "leche larga vida",
      "La Serenísima"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "lecheenterailolay",
    "name": "Leche entera",
    "brand": "Ilolay",
    "category": "Lácteos",
    "size": "1 L",
    "price": 1790,
    "aliases": [
      "leche entera",
      "leche larga vida",
      "Ilolay",
      "Ilolayes"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "lechedescremadasancor",
    "name": "Leche descremada",
    "brand": "Sancor",
    "category": "Lácteos",
    "size": "1 L",
    "price": 1820,
    "aliases": [
      "leche descremada",
      "Sancor",
      "Sancores"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "yerbamatetaragui",
    "name": "Yerba mate",
    "brand": "Taragüi",
    "category": "Almacén",
    "size": "500 g",
    "price": 3250,
    "aliases": [
      "yerba",
      "yerbas",
      "yerba mate",
      "Taragüi",
      "Taragüis"
    ],
    "emoji": "🧉",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "yerbamaterosamonte",
    "name": "Yerba mate",
    "brand": "Rosamonte",
    "category": "Almacén",
    "size": "500 g",
    "price": 3150,
    "aliases": [
      "yerba",
      "yerbas",
      "yerba mate",
      "Rosamonte",
      "Rosamontes"
    ],
    "emoji": "🧉",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "yerbamateunion",
    "name": "Yerba mate",
    "brand": "Unión",
    "category": "Almacén",
    "size": "500 g",
    "price": 3400,
    "aliases": [
      "yerba",
      "yerbas",
      "yerba mate",
      "Unión",
      "Uniónes"
    ],
    "emoji": "🧉",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "arrozlargofinomolinosala",
    "name": "Arroz largo fino",
    "brand": "Molinos Ala",
    "category": "Almacén",
    "size": "1 kg",
    "price": 2250,
    "aliases": [
      "arroz",
      "arrozes",
      "arroz blanco",
      "Molinos Ala"
    ],
    "emoji": "🌾",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "harina0000canuelas",
    "name": "Harina 0000",
    "brand": "Cañuelas",
    "category": "Almacén",
    "size": "1 kg",
    "price": 1700,
    "aliases": [
      "harina",
      "harinas",
      "harina 0000",
      "Cañuelas"
    ],
    "emoji": "🌾",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "aceitedegirasolnatura",
    "name": "Aceite de girasol",
    "brand": "Natura",
    "category": "Almacén",
    "size": "900 ml",
    "price": 3500,
    "aliases": [
      "aceite",
      "aceites",
      "aceite de girasol",
      "Natura",
      "Naturas"
    ],
    "emoji": "🍶",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "salfinadosanclas",
    "name": "Sal fina",
    "brand": "Dos Anclas",
    "category": "Almacén",
    "size": "500 g",
    "price": 1100,
    "aliases": [
      "sal",
      "sal fina",
      "Dos Anclas"
    ],
    "emoji": "🧂",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "fideostallarineslucchetti",
    "name": "Fideos tallarines",
    "brand": "Lucchetti",
    "category": "Almacén",
    "size": "500 g",
    "price": 1900,
    "aliases": [
      "fideos",
      "tallarines",
      "Lucchetti",
      "Lucchettis"
    ],
    "emoji": "🍝",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "galletitasdeaguacriollitas",
    "name": "Galletitas de agua",
    "brand": "Criollitas",
    "category": "Almacén",
    "size": "300 g",
    "price": 2300,
    "aliases": [
      "galletitas",
      "galletitas de agua",
      "Criollitas"
    ],
    "emoji": "🍪",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "galletitasdulcesoreo",
    "name": "Galletitas dulces",
    "brand": "Oreo",
    "category": "Almacén",
    "size": "118 g",
    "price": 1950,
    "aliases": [
      "galletitas dulces",
      "oreo",
      "oreos",
      "Oreo",
      "Oreos"
    ],
    "emoji": "🍪",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "cafemolidolavirginia",
    "name": "Café molido",
    "brand": "La Virginia",
    "category": "Almacén",
    "size": "250 g",
    "price": 6200,
    "aliases": [
      "cafe",
      "cafes",
      "cafe molido",
      "La Virginia"
    ],
    "emoji": "☕",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "cafeinstantaneoarlistan",
    "name": "Café instantáneo",
    "brand": "Arlistán",
    "category": "Almacén",
    "size": "100 g",
    "price": 5100,
    "aliases": [
      "cafe instantaneo",
      "cafe soluble",
      "Arlistán",
      "Arlistánes"
    ],
    "emoji": "☕",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "azucarclasicachango",
    "name": "Azúcar clásica",
    "brand": "Chango",
    "category": "Almacén",
    "size": "1 kg",
    "price": 1600,
    "aliases": [
      "azucar",
      "azucares",
      "azucar clasica",
      "Chango",
      "Changos"
    ],
    "emoji": "🛍️",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "mayonesahellmanns",
    "name": "Mayonesa",
    "brand": "Hellmann's",
    "category": "Almacén",
    "size": "475 g",
    "price": 3000,
    "aliases": [
      "mayonesa",
      "mayonesas",
      "Hellmann's"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "ketchuphellmanns",
    "name": "Kétchup",
    "brand": "Hellmann's",
    "category": "Almacén",
    "size": "250 g",
    "price": 2200,
    "aliases": [
      "ketchup",
      "ketchupes",
      "catsup",
      "catsupes",
      "Hellmann's"
    ],
    "emoji": "🍅",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "puredetomatelacampagnola",
    "name": "Puré de tomate",
    "brand": "La Campagnola",
    "category": "Almacén",
    "size": "520 g",
    "price": 1350,
    "aliases": [
      "pure de tomate",
      "tomate triturado",
      "La Campagnola"
    ],
    "emoji": "🍅",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "arvejasenlatainalpa",
    "name": "Arvejas en lata",
    "brand": "Inalpa",
    "category": "Almacén",
    "size": "300 g",
    "price": 1500,
    "aliases": [
      "arvejas",
      "arvejas en lata",
      "Inalpa",
      "Inalpas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "atunalnaturalcumana",
    "name": "Atún al natural",
    "brand": "Cumaná",
    "category": "Almacén",
    "size": "170 g",
    "price": 3500,
    "aliases": [
      "atun",
      "atunes",
      "atun al natural",
      "Cumaná",
      "Cumanás"
    ],
    "emoji": "🐟",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "detergenteparaplatoscif",
    "name": "Detergente para platos",
    "brand": "Cif",
    "category": "Limpieza",
    "size": "500 ml",
    "price": 2850,
    "aliases": [
      "detergente",
      "detergentes",
      "detergente para platos",
      "Cif"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "lavandinaclasicaquerubin",
    "name": "Lavandina clásica",
    "brand": "Querubín",
    "category": "Limpieza",
    "size": "1 L",
    "price": 1600,
    "aliases": [
      "lavandina",
      "lavandinas",
      "lejia",
      "lejias",
      "Querubín",
      "Querubínes"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "jabonliquidopararopaskip",
    "name": "Jabón líquido para ropa",
    "brand": "Skip",
    "category": "Limpieza",
    "size": "800 ml",
    "price": 6100,
    "aliases": [
      "jabon liquido",
      "jabon para ropa",
      "detergente para ropa",
      "Skip",
      "Skipes"
    ],
    "emoji": "🧺",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "suavizantecomfort",
    "name": "Suavizante",
    "brand": "Comfort",
    "category": "Limpieza",
    "size": "900 ml",
    "price": 4100,
    "aliases": [
      "suavizante",
      "suavizantes",
      "suavizante de ropa",
      "Comfort",
      "Comfortes"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "limpiadorcremosocif",
    "name": "Limpiador cremoso",
    "brand": "Cif",
    "category": "Limpieza",
    "size": "500 ml",
    "price": 3300,
    "aliases": [
      "limpiador cremoso",
      "crema limpiadora",
      "Cif"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "limpiadordepisosayudin",
    "name": "Limpiador de pisos",
    "brand": "Ayudín",
    "category": "Limpieza",
    "size": "900 ml",
    "price": 2900,
    "aliases": [
      "limpiador de pisos",
      "desinfectante",
      "desinfectantes",
      "Ayudín",
      "Ayudínes"
    ],
    "emoji": "🧴",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "papelhigienicoelite",
    "name": "Papel higiénico",
    "brand": "Elite",
    "category": "Limpieza",
    "size": "4 rollos",
    "price": 3500,
    "aliases": [
      "papel higienico",
      "papel de baño",
      "Elite",
      "Elites"
    ],
    "emoji": "🧻",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "rollodecocinasussex",
    "name": "Rollo de cocina",
    "brand": "Sussex",
    "category": "Limpieza",
    "size": "3 rollos",
    "price": 2800,
    "aliases": [
      "rollo de cocina",
      "rollos de cocina",
      "Sussex",
      "Sussexes"
    ],
    "emoji": "🧻",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "aguasingasecodelosandes",
    "name": "Agua sin gas",
    "brand": "Eco de los Andes",
    "category": "Bebidas",
    "size": "1,5 L",
    "price": 1500,
    "aliases": [
      "agua",
      "aguas",
      "agua mineral",
      "agua sin gas",
      "Eco de los Andes"
    ],
    "emoji": "💧",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "gaseosacolapepsi",
    "name": "Gaseosa cola",
    "brand": "Pepsi",
    "category": "Bebidas",
    "size": "1,5 L",
    "price": 2350,
    "aliases": [
      "pepsi",
      "pepsis",
      "gaseosa cola",
      "Pepsi",
      "Pepsis"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "gaseosalimalimon7up",
    "name": "Gaseosa lima limón",
    "brand": "7Up",
    "category": "Bebidas",
    "size": "1,5 L",
    "price": 2300,
    "aliases": [
      "seven up",
      "7up",
      "gaseosa lima limon",
      "7Up"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "jugodenaranjabaggio",
    "name": "Jugo de naranja",
    "brand": "Baggio",
    "category": "Bebidas",
    "size": "1 L",
    "price": 2400,
    "aliases": [
      "jugo de naranja",
      "zumo de naranja",
      "Baggio",
      "Baggios"
    ],
    "emoji": "🧃",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "cervezarubiaheineken",
    "name": "Cerveza rubia",
    "brand": "Heineken",
    "category": "Bebidas",
    "size": "330 ml",
    "price": 2700,
    "aliases": [
      "cerveza",
      "cervezas",
      "cerveza rubia",
      "Heineken",
      "Heinekenes"
    ],
    "emoji": "🍺",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "heladodechocolategrido",
    "name": "Helado de chocolate",
    "brand": "Grido",
    "category": "Helados",
    "size": "1 kg",
    "price": 7200,
    "aliases": [
      "helado de chocolate",
      "helado chocolate",
      "Grido",
      "Gridos"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "heladodevainillagrido",
    "name": "Helado de vainilla",
    "brand": "Grido",
    "category": "Helados",
    "size": "1 kg",
    "price": 6900,
    "aliases": [
      "helado de vainilla",
      "helado vainilla",
      "Grido",
      "Gridos"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "heladodedulcedelechegrido",
    "name": "Helado de dulce de leche",
    "brand": "Grido",
    "category": "Helados",
    "size": "1 kg",
    "price": 7300,
    "aliases": [
      "helado de dulce de leche",
      "helado dulce de leche",
      "Grido",
      "Gridos"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "heladodefrutillagrido",
    "name": "Helado de frutilla",
    "brand": "Grido",
    "category": "Helados",
    "size": "1 kg",
    "price": 7100,
    "aliases": [
      "helado de frutilla",
      "helado frutilla",
      "Grido",
      "Gridos"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "palitobombonfrigor",
    "name": "Palito bombón",
    "brand": "Frigor",
    "category": "Helados",
    "size": "1 unidad",
    "price": 2100,
    "aliases": [
      "palito bombon",
      "bombon helado",
      "Frigor",
      "Frigores"
    ],
    "emoji": "🍦",
    "tint": "#edf1e6",
    "photo": false
  },
  {
    "id": "off7790070411730",
    "name": "Arroz integral",
    "brand": "Gallo",
    "category": "Almacén",
    "size": "Envase",
    "price": 2300,
    "aliases": [
      "arroz",
      "arrozes",
      "Arroz integral",
      "Gallo",
      "Gallos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070411730",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790503198474",
    "name": "Arroz",
    "brand": "Dos Hermanos",
    "category": "Almacén",
    "size": "Envase",
    "price": 2300,
    "aliases": [
      "arroz",
      "arrozes",
      "Arroz",
      "Arrozes",
      "Dos Hermanos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790503198474",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070320322",
    "name": "fideos coditos",
    "brand": "favorita",
    "category": "Almacén",
    "size": "Envase",
    "price": 1900,
    "aliases": [
      "fideos",
      "fideos coditos",
      "favorita",
      "favoritas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070320322",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070336002",
    "name": "Fideos libre de gluten",
    "brand": "Matarazzo",
    "category": "Almacén",
    "size": "Envase",
    "price": 1900,
    "aliases": [
      "fideos",
      "Fideos libre de gluten",
      "Matarazzo",
      "Matarazzos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070336002",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070507228",
    "name": "Harina Leudante",
    "brand": "Blancaflor",
    "category": "Almacén",
    "size": "Envase",
    "price": 1800,
    "aliases": [
      "harina",
      "harinas",
      "Harina Leudante",
      "Blancaflor",
      "Blancaflores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070507228",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070562258",
    "name": "Harina de trigo 000 favorita",
    "brand": "Favorita",
    "category": "Almacén",
    "size": "Envase",
    "price": 1800,
    "aliases": [
      "harina",
      "harinas",
      "Harina de trigo 000 favorita",
      "Favorita",
      "Favoritas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070562258",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790199000020",
    "name": "Harina de Trigo 0000",
    "brand": "Morixe",
    "category": "Almacén",
    "size": "Envase",
    "price": 1800,
    "aliases": [
      "harina",
      "harinas",
      "Harina de Trigo 0000",
      "Morixe",
      "Morixes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790199000020",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070218216",
    "name": "Aceite de Oliva Extra Virgen",
    "brand": "Cocinero",
    "category": "Almacén",
    "size": "Envase",
    "price": 3500,
    "aliases": [
      "aceite",
      "aceites",
      "Aceite de Oliva Extra Virgen",
      "Cocinero",
      "Cocineros"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070218216",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790272001005",
    "name": "Aceite de girasol",
    "brand": "Natura",
    "category": "Almacén",
    "size": "Envase",
    "price": 3500,
    "aliases": [
      "aceite",
      "aceites",
      "Aceite de girasol",
      "Natura",
      "Naturas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790272001005",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791476034011",
    "name": "Lentejas súper rápidas",
    "brand": "Egran",
    "category": "Almacén",
    "size": "Envase",
    "price": 2000,
    "aliases": [
      "lentejas",
      "Lentejas súper rápidas",
      "Egran",
      "Egranes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791476034011",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7797470007921",
    "name": "Lentejas",
    "brand": "Marolio",
    "category": "Almacén",
    "size": "Envase",
    "price": 2000,
    "aliases": [
      "lentejas",
      "Lentejas",
      "Marolio",
      "Marolios"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7797470007921",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790499002441",
    "name": "Garbanzos",
    "brand": "la banda",
    "category": "Almacén",
    "size": "Envase",
    "price": 2100,
    "aliases": [
      "garbanzos",
      "Garbanzos",
      "la banda"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790499002441",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790790120325",
    "name": "Garbanzos",
    "brand": "Inca",
    "category": "Almacén",
    "size": "Envase",
    "price": 2100,
    "aliases": [
      "garbanzos",
      "Garbanzos",
      "Inca",
      "Incas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790790120325",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7797470007907",
    "name": "Garbanzos",
    "brand": "Marolio",
    "category": "Almacén",
    "size": "Envase",
    "price": 2100,
    "aliases": [
      "garbanzos",
      "Garbanzos",
      "Marolio",
      "Marolios"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7797470007907",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580131357",
    "name": "Atún en aceite",
    "brand": "La Campagnola",
    "category": "Almacén",
    "size": "Envase",
    "price": 3600,
    "aliases": [
      "atun",
      "atunes",
      "Atún en aceite",
      "La Campagnola"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580131357",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7793360129957",
    "name": "Atún desmenuzado al natural",
    "brand": "del Mar",
    "category": "Almacén",
    "size": "Envase",
    "price": 3600,
    "aliases": [
      "atun",
      "atunes",
      "Atún desmenuzado al natural",
      "del Mar"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7793360129957",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7798075090349",
    "name": "Atún Al Natural",
    "brand": "Delicias marinas",
    "category": "Almacén",
    "size": "Envase",
    "price": 3600,
    "aliases": [
      "atun",
      "atunes",
      "Atún Al Natural",
      "Delicias marinas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7798075090349",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792350067019",
    "name": "Inalpa Arvejas secas remojadas",
    "brand": "Inalpa",
    "category": "Almacén",
    "size": "Envase",
    "price": 1600,
    "aliases": [
      "arvejas",
      "Inalpa Arvejas secas remojadas",
      "Inalpa",
      "Inalpas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792350067019",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790040123717",
    "name": "Galletitas con avena y miel",
    "brand": "Bagley",
    "category": "Almacén",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "galletitas",
      "Galletitas con avena y miel",
      "Bagley",
      "Bagleyes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790040123717",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790040140943",
    "name": "Galletitas Cereal Mix Con Cacao",
    "brand": "Arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "galletitas",
      "Galletitas Cereal Mix Con Cacao",
      "Arcor",
      "Arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790040140943",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7796989008542",
    "name": "Pan Lactal Tipo Artesano Bimbo X",
    "brand": "Bimbo",
    "category": "Almacén",
    "size": "Envase",
    "price": 3200,
    "aliases": [
      "pan lactal",
      "Pan Lactal Tipo Artesano Bimbo X",
      "Bimbo",
      "Bimbos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7796989008542",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790199604594",
    "name": "Avena Instantánea",
    "brand": "Morixe",
    "category": "Almacén",
    "size": "Envase",
    "price": 2700,
    "aliases": [
      "avena",
      "avenas",
      "Avena Instantánea",
      "Morixe",
      "Morixes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790199604594",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790513005687",
    "name": "Avena gruesa schatzi",
    "brand": "Schatzi",
    "category": "Almacén",
    "size": "Envase",
    "price": 2700,
    "aliases": [
      "avena",
      "avenas",
      "Avena gruesa schatzi",
      "Schatzi",
      "Schatzis"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790513005687",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791476014044",
    "name": "Avena Tradicional",
    "brand": "Egran",
    "category": "Almacén",
    "size": "Envase",
    "price": 2700,
    "aliases": [
      "avena",
      "avenas",
      "Avena Tradicional",
      "Egran",
      "Egranes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791476014044",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070936479",
    "name": "Café",
    "brand": "Arlistan",
    "category": "Almacén",
    "size": "Envase",
    "price": 6400,
    "aliases": [
      "cafe",
      "cafes",
      "Café",
      "Cafés",
      "Arlistan",
      "Arlistanes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070936479",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790150000021",
    "name": "café bolsa",
    "brand": "La Virginia",
    "category": "Almacén",
    "size": "Envase",
    "price": 6400,
    "aliases": [
      "cafe",
      "cafes",
      "café bolsa",
      "La Virginia"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790150000021",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790550001239",
    "name": "Café tostado molido",
    "brand": "Cabrales",
    "category": "Almacén",
    "size": "Envase",
    "price": 6400,
    "aliases": [
      "cafe",
      "cafes",
      "Café tostado molido",
      "Cabrales"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790550001239",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791270012895",
    "name": "Cacao En Polvo",
    "brand": "Alpino",
    "category": "Almacén",
    "size": "Envase",
    "price": 4100,
    "aliases": [
      "cacao",
      "cacaos",
      "Cacao En Polvo",
      "Alpino",
      "Alpinos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791270012895",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7793323004802",
    "name": "Cacao Amargo Puro En Polvo",
    "brand": "Dicomere",
    "category": "Almacén",
    "size": "Envase",
    "price": 4100,
    "aliases": [
      "cacao",
      "cacaos",
      "Cacao Amargo Puro En Polvo",
      "Dicomere",
      "Dicomeres"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7793323004802",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580121303",
    "name": "Mermelada durazno",
    "brand": "Arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 3300,
    "aliases": [
      "mermelada",
      "mermeladas",
      "Mermelada durazno",
      "Arcor",
      "Arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580121303",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791113000911",
    "name": "Mermelada de frutilla",
    "brand": "Emeth",
    "category": "Almacén",
    "size": "Envase",
    "price": 3300,
    "aliases": [
      "mermelada",
      "mermeladas",
      "Mermelada de frutilla",
      "Emeth",
      "Emethes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791113000911",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792260000021",
    "name": "Mermelada de Durazno",
    "brand": "Orieta",
    "category": "Almacén",
    "size": "Envase",
    "price": 3300,
    "aliases": [
      "mermelada",
      "mermeladas",
      "Mermelada de Durazno",
      "Orieta",
      "Orietas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792260000021",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790080031195",
    "name": "Dulce de Leche",
    "brand": "SanCor",
    "category": "Almacén",
    "size": "Envase",
    "price": 3900,
    "aliases": [
      "dulce de leche",
      "Dulce de Leche",
      "SanCor",
      "SanCores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790080031195",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790080031850",
    "name": "Dulce de Leche de Campo",
    "brand": "San Cor",
    "category": "Almacén",
    "size": "Envase",
    "price": 3900,
    "aliases": [
      "dulce de leche",
      "Dulce de Leche de Campo",
      "San Cor"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790080031850",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790616000411",
    "name": "Dulce de leche",
    "brand": "Vacalin",
    "category": "Almacén",
    "size": "Envase",
    "price": 3900,
    "aliases": [
      "dulce de leche",
      "Dulce de leche",
      "Vacalin",
      "Vacalines"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790616000411",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791866000336",
    "name": "Mayonesa Natura",
    "brand": "Natura",
    "category": "Almacén",
    "size": "Envase",
    "price": 2600,
    "aliases": [
      "mayonesa",
      "mayonesas",
      "Mayonesa Natura",
      "Natura",
      "Naturas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791866000336",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791866000558",
    "name": "Mayonesa",
    "brand": "Dia",
    "category": "Almacén",
    "size": "Envase",
    "price": 2600,
    "aliases": [
      "mayonesa",
      "mayonesas",
      "Mayonesa",
      "Mayonesas",
      "Dia"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791866000558",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791866001579",
    "name": "Mayonesa con aceite de oliva",
    "brand": "agd",
    "category": "Almacén",
    "size": "Envase",
    "price": 2600,
    "aliases": [
      "mayonesa",
      "mayonesas",
      "Mayonesa con aceite de oliva",
      "agd"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791866001579",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791866000381",
    "name": "Ketchup Natura",
    "brand": "Natura",
    "category": "Almacén",
    "size": "Envase",
    "price": 2400,
    "aliases": [
      "ketchup",
      "ketchupes",
      "Ketchup Natura",
      "Natura",
      "Naturas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791866000381",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7794000005464",
    "name": "ketchup Hellmans x 400 BT",
    "brand": "Hellmann's,Unilever",
    "category": "Almacén",
    "size": "Envase",
    "price": 2400,
    "aliases": [
      "ketchup",
      "ketchupes",
      "ketchup Hellmans x 400 BT",
      "Hellmann's,Unilever",
      "Hellmann's,Unileveres"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7794000005464",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7794000006485",
    "name": "Mostaza \"Savora\" 500 g",
    "brand": "Savora",
    "category": "Almacén",
    "size": "Envase",
    "price": 2000,
    "aliases": [
      "mostaza",
      "mostazas",
      "Mostaza \"Savora\" 500 g",
      "Savora",
      "Savoras"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7794000006485",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7798126291046",
    "name": "Mostaza A La Antigua",
    "brand": "Arytza",
    "category": "Almacén",
    "size": "Envase",
    "price": 2000,
    "aliases": [
      "mostaza",
      "mostazas",
      "Mostaza A La Antigua",
      "Arytza",
      "Arytzas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7798126291046",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791866004211",
    "name": "Aderezo a base de Mostaza",
    "brand": "Natura",
    "category": "Almacén",
    "size": "Envase",
    "price": 2000,
    "aliases": [
      "mostaza",
      "mostazas",
      "Aderezo a base de Mostaza",
      "Natura",
      "Naturas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791866004211",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580138738",
    "name": "Polenta instantánea",
    "brand": "Arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 1600,
    "aliases": [
      "polenta",
      "polentas",
      "Polenta instantánea",
      "Arcor",
      "Arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580138738",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792170007196",
    "name": "Polenta Magica",
    "brand": "Quaker",
    "category": "Almacén",
    "size": "Envase",
    "price": 1600,
    "aliases": [
      "polenta",
      "polentas",
      "Polenta Magica",
      "Quaker",
      "Quakeres"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792170007196",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580980009",
    "name": "Choclo Amarillo Entero",
    "brand": "Arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 1700,
    "aliases": [
      "choclo",
      "choclos",
      "Choclo Amarillo Entero",
      "Arcor",
      "Arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580980009",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792290279046",
    "name": "Choclo en granos",
    "brand": "Tarragona",
    "category": "Almacén",
    "size": "Envase",
    "price": 1700,
    "aliases": [
      "choclo",
      "choclos",
      "Choclo en granos",
      "Tarragona",
      "Tarragonas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792290279046",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792350067033",
    "name": "Choclo en grano",
    "brand": "Inalpa",
    "category": "Almacén",
    "size": "Envase",
    "price": 1700,
    "aliases": [
      "choclo",
      "choclos",
      "Choclo en grano",
      "Inalpa",
      "Inalpas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792350067033",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580980900",
    "name": "Porotos",
    "brand": "Arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 2400,
    "aliases": [
      "porotos",
      "Porotos",
      "Arcor",
      "Arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580980900",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792350067101",
    "name": "Porotos negros",
    "brand": "inalpa",
    "category": "Almacén",
    "size": "Envase",
    "price": 2400,
    "aliases": [
      "porotos",
      "Porotos negros",
      "inalpa",
      "inalpas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792350067101",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790130000034",
    "name": "Vinagre de alcohol Menoyo",
    "brand": "Menoyo",
    "category": "Almacén",
    "size": "Envase",
    "price": 1700,
    "aliases": [
      "vinagre",
      "vinagres",
      "Vinagre de alcohol Menoyo",
      "Menoyo",
      "Menoyos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790130000034",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790045000587",
    "name": "Granola Almendras, avena & coco",
    "brand": "Granix,Granola",
    "category": "Almacén",
    "size": "Envase",
    "price": 4100,
    "aliases": [
      "granola",
      "granolas",
      "Granola Almendras, avena & coco",
      "Granix,Granola",
      "Granix,Granolas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790045000587",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790380015031",
    "name": "Granola Con Semillas",
    "brand": "Flow Cereal",
    "category": "Almacén",
    "size": "Envase",
    "price": 4100,
    "aliases": [
      "granola",
      "granolas",
      "Granola Con Semillas",
      "Flow Cereal"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790380015031",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790524323725",
    "name": "Granola Seeds & Nuts Go Natural",
    "brand": "Croppers",
    "category": "Almacén",
    "size": "Envase",
    "price": 4100,
    "aliases": [
      "granola",
      "granolas",
      "Granola Seeds & Nuts Go Natural",
      "Croppers"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790524323725",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790040135741",
    "name": "Cereal mix avena y pasas",
    "brand": "Arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 3500,
    "aliases": [
      "cereal",
      "cereales",
      "Cereal mix avena y pasas",
      "Arcor",
      "Arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790040135741",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790127000252",
    "name": "Aceitunas Negras",
    "brand": "Vanoli",
    "category": "Almacén",
    "size": "Envase",
    "price": 3400,
    "aliases": [
      "aceitunas",
      "Aceitunas Negras",
      "Vanoli",
      "Vanolis"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790127000252",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792070000532",
    "name": "Aceitunas Negras en Salmuera",
    "brand": "Nucete",
    "category": "Almacén",
    "size": "Envase",
    "price": 3400,
    "aliases": [
      "aceitunas",
      "Aceitunas Negras en Salmuera",
      "Nucete",
      "Nucetes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792070000532",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7798080521722",
    "name": "Aceitunas Verdes",
    "brand": "La Toscana",
    "category": "Almacén",
    "size": "Envase",
    "price": 3400,
    "aliases": [
      "aceitunas",
      "Aceitunas Verdes",
      "La Toscana"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7798080521722",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790407031013",
    "name": "Chocolate Semiamargo",
    "brand": "Aguila",
    "category": "Almacén",
    "size": "Envase",
    "price": 3000,
    "aliases": [
      "chocolate",
      "chocolates",
      "Chocolate Semiamargo",
      "Aguila",
      "Aguilas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790407031013",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580033507",
    "name": "Chocolate cofler con almendras",
    "brand": "arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 3000,
    "aliases": [
      "chocolate",
      "chocolates",
      "Chocolate cofler con almendras",
      "arcor",
      "arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580033507",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070507105",
    "name": "Yerba mate elaborada con palo",
    "brand": "Cruz de Malta",
    "category": "Almacén",
    "size": "Envase",
    "price": 3300,
    "aliases": [
      "yerba",
      "yerbas",
      "Yerba mate elaborada con palo",
      "Cruz de Malta"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070507105",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070508645",
    "name": "Yerba mate elaborada con palo",
    "brand": "Nobleza Gaucha",
    "category": "Almacén",
    "size": "Envase",
    "price": 3300,
    "aliases": [
      "yerba",
      "yerbas",
      "Yerba mate elaborada con palo",
      "Nobleza Gaucha"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070508645",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790326002064",
    "name": "Yerba Mate Orgánica Pampa",
    "brand": "Pampa",
    "category": "Almacén",
    "size": "Envase",
    "price": 3300,
    "aliases": [
      "yerba",
      "yerbas",
      "Yerba Mate Orgánica Pampa",
      "Pampa",
      "Pampas"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790326002064",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790040999404",
    "name": "Galletas de salvado",
    "brand": "bagley",
    "category": "Almacén",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "galletas",
      "Galletas de salvado",
      "bagley",
      "bagleyes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790040999404",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790045827535",
    "name": "Galletas de Cereal",
    "brand": "Granix",
    "category": "Almacén",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "galletas",
      "Galletas de Cereal",
      "Granix",
      "Granixes"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790045827535",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790503198641",
    "name": "Galletas de Arroz Dulces",
    "brand": "Dos Hermanos",
    "category": "Almacén",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "galletas",
      "Galletas de Arroz Dulces",
      "Dos Hermanos"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790503198641",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7798132920848",
    "name": "Salsa de Tomate Perita Clásico",
    "brand": "Canale",
    "category": "Almacén",
    "size": "Envase",
    "price": 1400,
    "aliases": [
      "salsa de tomate",
      "Salsa de Tomate Perita Clásico",
      "Canale",
      "Canales"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7798132920848",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580221904",
    "name": "Puré de Tomate",
    "brand": "Arcor",
    "category": "Almacén",
    "size": "Envase",
    "price": 1400,
    "aliases": [
      "pure de tomate",
      "Puré de Tomate",
      "Arcor",
      "Arcores"
    ],
    "emoji": "🥫",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580221904",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790742106605",
    "name": "Leche Descremada en Polvo Instantánea",
    "brand": "La Serenisima",
    "category": "Lácteos",
    "size": "Envase",
    "price": 1900,
    "aliases": [
      "leche",
      "leches",
      "Leche Descremada en Polvo Instantánea",
      "La Serenisima"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790742106605",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790787002535",
    "name": "Leche parcialmente descremada",
    "brand": "Ilolay",
    "category": "Lácteos",
    "size": "Envase",
    "price": 1900,
    "aliases": [
      "leche",
      "leches",
      "Leche parcialmente descremada",
      "Ilolay",
      "Ilolayes"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790787002535",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790890070049",
    "name": "Leche De Almendra Original",
    "brand": "AMANDE",
    "category": "Lácteos",
    "size": "Envase",
    "price": 1900,
    "aliases": [
      "leche",
      "leches",
      "Leche De Almendra Original",
      "AMANDE",
      "AMANDEs"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790890070049",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790742662026",
    "name": "Yogur bebible",
    "brand": "La Serenisima",
    "category": "Lácteos",
    "size": "Envase",
    "price": 1800,
    "aliases": [
      "yogur",
      "yogures",
      "Yogur bebible",
      "La Serenisima"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790742662026",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791058002421",
    "name": "yogur descremado",
    "brand": "manfrey",
    "category": "Lácteos",
    "size": "Envase",
    "price": 1800,
    "aliases": [
      "yogur",
      "yogures",
      "yogur descremado",
      "manfrey",
      "manfreyes"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791058002421",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790244941223",
    "name": "Queso Crema",
    "brand": "San Ignacio",
    "category": "Lácteos",
    "size": "Envase",
    "price": 5500,
    "aliases": [
      "queso",
      "quesos",
      "Queso Crema",
      "San Ignacio"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790244941223",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790398100118",
    "name": "Queso rallado",
    "brand": "La Paulina",
    "category": "Lácteos",
    "size": "Envase",
    "price": 5500,
    "aliases": [
      "queso",
      "quesos",
      "Queso rallado",
      "La Paulina"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790398100118",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790742135100",
    "name": "Manteca para untar light",
    "brand": "la serenisima",
    "category": "Lácteos",
    "size": "Envase",
    "price": 2600,
    "aliases": [
      "manteca",
      "mantecas",
      "Manteca para untar light",
      "la serenisima"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790742135100",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790787960651",
    "name": "Manteca ilolay 100g 3263956",
    "brand": "Ilolay",
    "category": "Lácteos",
    "size": "Envase",
    "price": 2600,
    "aliases": [
      "manteca",
      "mantecas",
      "Manteca ilolay 100g 3263956",
      "Ilolay",
      "Ilolayes"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790787960651",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790398000265",
    "name": "crema de leche x200",
    "brand": "La paulina",
    "category": "Lácteos",
    "size": "Envase",
    "price": 2700,
    "aliases": [
      "crema de leche",
      "crema de leche x200",
      "La paulina"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790398000265",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7793913013443",
    "name": "Crema De Leche Doble tregar x 350",
    "brand": "Tregar",
    "category": "Lácteos",
    "size": "Envase",
    "price": 2700,
    "aliases": [
      "crema de leche",
      "Crema De Leche Doble tregar x 350",
      "Tregar",
      "Tregares"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7793913013443",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7794820902967",
    "name": "Crema de Leche",
    "brand": "Milkaut",
    "category": "Lácteos",
    "size": "Envase",
    "price": 2700,
    "aliases": [
      "crema de leche",
      "Crema de Leche",
      "Milkaut",
      "Milkautes"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7794820902967",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7793913013665",
    "name": "Ricota tregar clásica x290",
    "brand": "Tregar",
    "category": "Lácteos",
    "size": "Envase",
    "price": 3800,
    "aliases": [
      "ricota",
      "ricotas",
      "Ricota tregar clásica x290",
      "Tregar",
      "Tregares"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7793913013665",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7798060854093",
    "name": "Queso Mozzarella Fetas",
    "brand": "Tonadita",
    "category": "Lácteos",
    "size": "Envase",
    "price": 6900,
    "aliases": [
      "mozzarella",
      "mozzarellas",
      "Queso Mozzarella Fetas",
      "Tonadita",
      "Tonaditas"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7798060854093",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790080031904",
    "name": "Dulce de Leche Repostero",
    "brand": "Sancor",
    "category": "Lácteos",
    "size": "Envase",
    "price": 3900,
    "aliases": [
      "dulce de leche",
      "Dulce de Leche Repostero",
      "Sancor",
      "Sancores"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790080031904",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790244941889",
    "name": "Dulce de leche",
    "brand": "San Ignacio",
    "category": "Lácteos",
    "size": "Envase",
    "price": 3900,
    "aliases": [
      "dulce de leche",
      "Dulce de leche",
      "San Ignacio"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790244941889",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790616018652",
    "name": "Dulce De Leche",
    "brand": "Vacalin",
    "category": "Lácteos",
    "size": "Envase",
    "price": 3900,
    "aliases": [
      "dulce de leche",
      "Dulce De Leche",
      "Vacalin",
      "Vacalines"
    ],
    "emoji": "🥛",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790616018652",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790315000439",
    "name": "Agua Mineral Villavicencio 1.5 LT",
    "brand": "Villavicencio",
    "category": "Bebidas",
    "size": "Envase",
    "price": 1500,
    "aliases": [
      "agua mineral",
      "Agua Mineral Villavicencio 1.5 LT",
      "Villavicencio",
      "Villavicencios"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790315000439",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790895000232",
    "name": "Coca-Cola lata",
    "brand": "Coca-Cola",
    "category": "Bebidas",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "coca cola",
      "Coca-Cola lata",
      "Coca-Cola",
      "Coca-Colas"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790895000232",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790895000829",
    "name": "Sprite",
    "brand": "Sprite",
    "category": "Bebidas",
    "size": "Envase",
    "price": 2400,
    "aliases": [
      "sprite",
      "sprites",
      "Sprite",
      "Sprites"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790895000829",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790895001017",
    "name": "Fanta",
    "brand": "Fanta",
    "category": "Bebidas",
    "size": "Envase",
    "price": 2400,
    "aliases": [
      "fanta",
      "fantas",
      "Fanta",
      "Fantas"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790895001017",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790070507358",
    "name": "Jugo 100% de limón",
    "brand": "Minerva",
    "category": "Bebidas",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "jugo",
      "jugos",
      "Jugo 100% de limón",
      "Minerva",
      "Minervas"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790070507358",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790895009853",
    "name": "Jugo de manzana",
    "brand": "Cepita,Coca-Cola",
    "category": "Bebidas",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "jugo",
      "jugos",
      "Jugo de manzana",
      "Cepita,Coca-Cola",
      "Cepita,Coca-Colas"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790895009853",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7795633000154",
    "name": "Jugo de uva tinto",
    "brand": "Gantelli",
    "category": "Bebidas",
    "size": "Envase",
    "price": 2500,
    "aliases": [
      "jugo",
      "jugos",
      "Jugo de uva tinto",
      "Gantelli",
      "Gantellis"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7795633000154",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792798014019",
    "name": "Cerveza ligera sin gluten",
    "brand": "Cerveza Michelov",
    "category": "Bebidas",
    "size": "Envase",
    "price": 3800,
    "aliases": [
      "cerveza",
      "cervezas",
      "Cerveza ligera sin gluten",
      "Cerveza Michelov"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792798014019",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7792798001972",
    "name": "Patagonia Cerveza Kilómetro 24.7 Session IPA con Sauco",
    "brand": "Patagonia",
    "category": "Bebidas",
    "size": "Envase",
    "price": 3800,
    "aliases": [
      "cerveza",
      "cervezas",
      "Patagonia Cerveza Kilómetro 24.7 Session IPA con Sauco",
      "Patagonia",
      "Patagonias"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7792798001972",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7791813423058",
    "name": "Gaseosa",
    "brand": "pepsi",
    "category": "Bebidas",
    "size": "Envase",
    "price": 2400,
    "aliases": [
      "gaseosa",
      "gaseosas",
      "Gaseosa",
      "Gaseosas",
      "pepsi",
      "pepsis"
    ],
    "emoji": "🥤",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7791813423058",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7790580118143",
    "name": "Helado Bon o Bon",
    "brand": "Arcor Helados,Arcor,bon o bon",
    "category": "Helados",
    "size": "Envase",
    "price": 6900,
    "aliases": [
      "helado",
      "helados",
      "Helado Bon o Bon",
      "Arcor Helados,Arcor,bon o bon"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7790580118143",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "off7798183770522",
    "name": "Helado",
    "brand": "Grido",
    "category": "Helados",
    "size": "Envase",
    "price": 6900,
    "aliases": [
      "helado",
      "helados",
      "Helado",
      "Helados",
      "Grido",
      "Gridos"
    ],
    "emoji": "🍨",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://world.openfoodfacts.org/product/7798183770522",
    "credit": "Open Food Facts contributors · CC BY-SA"
  },
  {
    "id": "unidadtomate",
    "name": "Tomate redondo",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 380,
    "category": "Verdulería",
    "aliases": [
      "tomate",
      "tomates",
      "tomate redondo"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Tomato_je.jpg",
    "credit": "Softeis · CC BY-SA 3.0",
    "weighted": false,
    "photoId": "tomate",
    "unitVariant": true
  },
  {
    "id": "unidadcebolla",
    "name": "Cebolla común",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 270,
    "category": "Verdulería",
    "aliases": [
      "cebolla",
      "cebollas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Mixed_onions.jpg",
    "credit": "Colin · CC BY-SA 3.0",
    "weighted": false,
    "photoId": "cebolla",
    "unitVariant": true
  },
  {
    "id": "unidadpapa",
    "name": "Papa blanca",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 320,
    "category": "Verdulería",
    "aliases": [
      "papa",
      "papas",
      "patata",
      "patatas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Patates.jpg",
    "credit": "Scott Bauer, USDA ARS · Public domain",
    "weighted": false,
    "photoId": "papa",
    "unitVariant": true
  },
  {
    "id": "unidadzanahoria",
    "name": "Zanahoria",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 200,
    "category": "Verdulería",
    "aliases": [
      "zanahoria",
      "zanahorias"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Vegetable-Carrot-Bundle-wStalks.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false,
    "photoId": "zanahoria",
    "unitVariant": true
  },
  {
    "id": "unidadbatata",
    "name": "Batata",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 460,
    "category": "Verdulería",
    "aliases": [
      "batata",
      "batatas",
      "boniato",
      "boniatos"
    ],
    "emoji": "🍠",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "batata",
    "unitVariant": true
  },
  {
    "id": "unidadberenjena",
    "name": "Berenjena",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 590,
    "category": "Verdulería",
    "aliases": [
      "berenjena",
      "berenjenas"
    ],
    "emoji": "🍆",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "berenjena",
    "unitVariant": true
  },
  {
    "id": "unidadzapallito",
    "name": "Zapallito verde",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 460,
    "category": "Verdulería",
    "aliases": [
      "zapallito",
      "zapallitos",
      "zapallito verde"
    ],
    "emoji": "🥒",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "zapallito",
    "unitVariant": true
  },
  {
    "id": "unidadzucchini",
    "name": "Zucchini",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 550,
    "category": "Verdulería",
    "aliases": [
      "zucchini",
      "zucchinis",
      "calabacin",
      "calabacines"
    ],
    "emoji": "🥒",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "zucchini",
    "unitVariant": true
  },
  {
    "id": "unidadmorron",
    "name": "Morrón rojo",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 700,
    "category": "Verdulería",
    "aliases": [
      "morron",
      "morrones",
      "pimiento rojo"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Green-Yellow-Red-Pepper-2009.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false,
    "photoId": "morron",
    "unitVariant": true
  },
  {
    "id": "unidadbanana",
    "name": "Banana",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 320,
    "category": "Verdulería",
    "aliases": [
      "banana",
      "bananas",
      "platano",
      "platanos"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "banana",
    "unitVariant": true
  },
  {
    "id": "unidadmanzana",
    "name": "Manzana roja",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 470,
    "category": "Verdulería",
    "aliases": [
      "manzana",
      "manzanas",
      "manzana roja"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Pink_lady_and_cross_section.jpg",
    "credit": "Wikimedia Commons · ver autor y licencia",
    "weighted": false,
    "photoId": "manzana",
    "unitVariant": true
  },
  {
    "id": "unidadnaranja",
    "name": "Naranja",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 380,
    "category": "Verdulería",
    "aliases": [
      "naranja",
      "naranjas"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "naranja",
    "unitVariant": true
  },
  {
    "id": "unidadlimon",
    "name": "Limón",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 220,
    "category": "Verdulería",
    "aliases": [
      "limon",
      "limones"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "limon",
    "unitVariant": true
  },
  {
    "id": "unidadpera",
    "name": "Pera",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 520,
    "category": "Verdulería",
    "aliases": [
      "pera",
      "peras"
    ],
    "emoji": "🥬",
    "tint": "#edf1e6",
    "photo": true,
    "source": "https://commons.wikimedia.org/wiki/File:Pear_fruit_in_illorin.jpg",
    "credit": "Eunice Ameh · CC0",
    "weighted": false,
    "photoId": "pera",
    "unitVariant": true
  },
  {
    "id": "unidadpalta",
    "name": "Palta",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 1140,
    "category": "Verdulería",
    "aliases": [
      "palta",
      "paltas",
      "aguacate",
      "aguacates"
    ],
    "emoji": "🥑",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "palta",
    "unitVariant": true
  },
  {
    "id": "unidadmandarina",
    "name": "Mandarina",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 220,
    "category": "Verdulería",
    "aliases": [
      "mandarina",
      "mandarinas"
    ],
    "emoji": "🍊",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "mandarina",
    "unitVariant": true
  },
  {
    "id": "unidaddurazno",
    "name": "Durazno",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 580,
    "category": "Verdulería",
    "aliases": [
      "durazno",
      "duraznos",
      "melocoton",
      "melocotones"
    ],
    "emoji": "🍑",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "durazno",
    "unitVariant": true
  },
  {
    "id": "unidadkiwi",
    "name": "Kiwi",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 350,
    "category": "Verdulería",
    "aliases": [
      "kiwi",
      "kiwis"
    ],
    "emoji": "🥝",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "kiwi",
    "unitVariant": true
  },
  {
    "id": "unidadpepino",
    "name": "Pepino",
    "brand": "A granel",
    "size": "1 unidad aprox.",
    "price": 420,
    "category": "Verdulería",
    "aliases": [
      "pepino",
      "pepinos"
    ],
    "emoji": "🥒",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "pepino",
    "unitVariant": true
  },
  {
    "id": "unidadchorizo",
    "name": "Chorizo fresco",
    "brand": "Carnicería",
    "size": "1 unidad aprox.",
    "price": 1250,
    "category": "Carnicería",
    "aliases": [
      "chorizo",
      "chorizos"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "chorizo",
    "unitVariant": true
  },
  {
    "id": "unidadmilanesa",
    "name": "Nalga para milanesas",
    "brand": "Carnicería",
    "size": "1 unidad aprox.",
    "price": 2250,
    "category": "Carnicería",
    "aliases": [
      "milanesa",
      "milanesas",
      "mil anesas",
      "nalga",
      "nalgas",
      "milanesa de carne",
      "milanesas de carne",
      "bifes para milanesa",
      "nalga para milanesas"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "milanesa",
    "unitVariant": true
  },
  {
    "id": "unidadmilapollo",
    "name": "Milanesas de pollo",
    "brand": "Carnicería",
    "size": "1 unidad aprox.",
    "price": 1530,
    "category": "Carnicería",
    "aliases": [
      "milanesa de pollo",
      "milanesas de pollo"
    ],
    "emoji": "🍗",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "milapollo",
    "unitVariant": true
  },
  {
    "id": "unidadpechuga",
    "name": "Pechuga de pollo",
    "brand": "Granja",
    "size": "1 unidad aprox.",
    "price": 2230,
    "category": "Carnicería",
    "aliases": [
      "pechuga",
      "pechugas",
      "pechuga de pollo",
      "filet de pollo",
      "filetes de pollo"
    ],
    "emoji": "🥩",
    "tint": "#edf1e6",
    "photo": false,
    "source": "",
    "credit": "",
    "weighted": false,
    "photoId": "pechuga",
    "unitVariant": true
  }
];
