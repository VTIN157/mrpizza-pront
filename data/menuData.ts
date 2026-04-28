export interface Size { label: string; price: number }
export interface PizzaSize { label: string; price: number; max_flavors: number }
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes?: Size[];
  is_special?: boolean;
  special_extra?: number;
}
export interface MenuCategory {
  id: string;
  name: string;
  icon?: string;
  image_url?: string;
  is_pizza?: boolean;
  pizza_sizes?: PizzaSize[];
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    "id": "bdf1b8d8-663e-41de-aff9-df048b16fc58",
    "name": "PIZZA",
    "icon": "🍕",
    "image_url": "https://watjejwgtieqfkpebkfz.supabase.co/storage/v1/object/public/logos/173b3f04-9c7d-4e55-aff7-1ec1ce9f45f2/category-bdf1b8d8-663e-41de-aff9-df048b16fc58-1777252092361.jpg",
    "is_pizza": true,
    "pizza_sizes": [
      {
        "label": "Pequena",
        "price": 25,
        "max_flavors": 1
      },
      {
        "label": "Média",
        "price": 35,
        "max_flavors": 2
      },
      {
        "label": "Grande",
        "price": 45,
        "max_flavors": 3
      },
      {
        "label": "Família",
        "price": 55,
        "max_flavors": 4
      }
    ],
    "items": [
      {
        "id": "ff4cb144-2787-4807-9b4e-cc6b654b6fb6",
        "name": "MUSSARELA",
        "description": "Molho de tomate, queijo mussarela, orégano e azeitonas.",
        "price": 0
      },
      {
        "id": "2b2dd459-ab15-4148-8596-95f05917a1de",
        "name": "CALABRESA",
        "description": "Molho de tomate, mussarela, calabresa fatiada, cebola e orégano.",
        "price": 0
      },
      {
        "id": "e201e84e-2d89-46e2-a5d6-0a4ca9a89343",
        "name": "PORTUGUESA",
        "description": "Molho de tomate, mussarela, presunto, ovos cozidos, cebola, pimentão, ervilha e azeitona.",
        "price": 0
      },
      {
        "id": "9b228e5b-a277-44fa-9ea5-faec2a7b30a1",
        "name": "MARGUERITA",
        "description": "Molho de tomate, mussarela, tomate em rodelas, manjericão fresco e parmesão.",
        "price": 0
      },
      {
        "id": "8fa0b45a-a3ce-418f-8d7f-b741c2ccda01",
        "name": "NAPOLITANA",
        "description": "Molho de tomate, mussarela, tomate picado, alho e parmesão.",
        "price": 0
      },
      {
        "id": "e05592ba-2669-43f1-8b4c-bb13a4f110e0",
        "name": "BAIANA",
        "description": "Molho de tomate, mussarela, calabresa moída apimentada, cebola e pimenta.",
        "price": 0
      },
      {
        "id": "b76887ac-aceb-404b-ac7d-79ddeda83df5",
        "name": "QUATRO QUEIJOS",
        "description": "Molho de tomate, mussarela, provolone, parmesão e catupiry/gorgonzola.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "166f1135-dc6a-4409-b8b4-62f27022e110",
        "name": "FRANGO COM CATUPIRY",
        "description": "Molho de tomate, mussarela, frango desfiado temperado e catupiry.",
        "price": 0
      },
      {
        "id": "90218837-a203-484b-9b9d-b23632221cce",
        "name": "ATUM",
        "description": "Molho de tomate, mussarela, atum, cebola e orégano.",
        "price": 0
      },
      {
        "id": "b2aeba69-ac13-46d7-9c8b-59f53aa5e5de",
        "name": "MILHO COM BACON",
        "description": "Molho de tomate, mussarela, milho verde e bacon crocante.",
        "price": 0
      },
      {
        "id": "42492afe-ac00-4f43-a7da-7fd6adf048e2",
        "name": "STROGONOFF DE FRANGO",
        "description": "Molho de tomate, mussarela, frango ao molho strogonoff e batata palha.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "b5f4c38a-ffb6-46b9-a473-a66975b10551",
        "name": "STROGONOFF DE CARNE",
        "description": "Molho de tomate, mussarela, carne ao molho strogonoff e batata palha.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "dd93a8f8-94fb-452b-a84c-a1f3f677a331",
        "name": "MEXICANA",
        "description": "Molho de tomate, mussarela, carne moída temperada, pimenta, milho e cheddar.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "9a2c744b-e83c-4639-b2fe-778086f15f60",
        "name": "LOMBO CANADENSE",
        "description": "Molho de tomate, mussarela, lombo canadense, cebola e catupiry.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "88d78b54-232b-4d83-b410-40e231fbc18c",
        "name": "PALMITO",
        "description": "Molho de tomate, mussarela, palmito picado, tomate e orégano.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "c80655f4-9a90-498c-a251-3e13e3bae026",
        "name": "BROCOLIS C/BACON",
        "description": "Molho de tomate, mussarela, brócolis refogado, bacon e alho.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "87d673fb-6f26-4390-9ac5-81735563f6dd",
        "name": "CAMARÃO",
        "description": "Molho de tomate, mussarela, camarão temperado e catupiry.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "45d43db1-fd66-4008-a99f-ba35eb3870d2",
        "name": "CARNE SECA C/CATUPIRY",
        "description": "Molho de tomate, mussarela, carne seca desfiada, cebola roxa e catupiry.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "20847070-a754-4c55-a07b-6bc0b9354fef",
        "name": "PARMEGIANA",
        "description": "Molho de tomate, mussarela, frango desfiado ou carne, molho especial e parmesão.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "22942ac8-e468-4cf4-a76a-1f6d49d6adb3",
        "name": "RÚCULA C/TOMATE SECO",
        "description": "Molho de tomate, mussarela, rúcula fresca, tomate seco e parmesão.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "57622f45-d291-461c-9b91-dd6c4dc60388",
        "name": "CHOCOLATE",
        "description": "Chocolate ao leite derretido e granulado.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "699062db-547b-4cc3-a52b-ee321f160f70",
        "name": "CHOCOLATE C/MORANGO",
        "description": "Chocolate ao leite e morangos frescos.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "ced6c9ab-f4f3-40c3-9023-b278a6c8b392",
        "name": "ROMEU E JULIETA",
        "description": "Mussarela, goiabada e queijo minas.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "ba9f61b6-e0ee-4de0-9c59-1ca668725236",
        "name": "BANANA C/CANELA",
        "description": "Banana fatiada, açúcar, canela e leite condensado.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "5839c468-2876-417d-b6ae-c26657eb2ae4",
        "name": "PRESTÍGIO",
        "description": "Chocolate ao leite, coco ralado e leite condensado.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "71bab510-2d56-41cb-ab8f-747607cc20c5",
        "name": "NUTELLA",
        "description": "Creme de avelã e leite condensado.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "2c327e40-a72f-454c-9aec-2859f535076d",
        "name": "NUTELLA C/MORANGO",
        "description": "Creme de avelã e morangos frescos.",
        "price": 0,
        "is_special": true,
        "special_extra": 5
      },
      {
        "id": "f94492ff-0721-452c-a747-f3aa60b63aef",
        "name": "NORDESTINA",
        "description": "Carne de sol desfiada, cebola roxa, queijo coalho e manteiga da terra.",
        "price": 0
      },
      {
        "id": "f48e2cdd-f84c-4209-ba51-75da482cd44c",
        "name": "BAIANA ESPECIAL",
        "description": "Calabresa moída, pimenta, ovos e cebola.",
        "price": 0
      },
      {
        "id": "645b4d88-5624-49da-9917-ec5d8d3d0df0",
        "name": "CAIPIRA",
        "description": "Frango desfiado, milho, catupiry e cheiro-verde.",
        "price": 0
      },
      {
        "id": "4fcb0d9b-4159-449a-bd52-2b5a666c185c",
        "name": "MINEIRA",
        "description": "Linguiça artesanal, milho, cebola e queijo minas.",
        "price": 0
      },
      {
        "id": "62cd9397-84a3-47a0-a65e-6d9dd8774c32",
        "name": "VEGETARIANA",
        "description": "Mussarela, palmito, cebola, tomate, milho, ervilha e pimentão.",
        "price": 0
      }
    ]
  }
];
