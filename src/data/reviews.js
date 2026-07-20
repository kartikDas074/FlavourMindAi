export const reviews = [
  {
    id: "REV-1001",
    customer: {
      name: "Michael Johnson",
      avatar: "https://i.pravatar.cc/150?u=michael",
      email: "michael.j@example.com"
    },
    food: {
      id: "f3",
      name: "Truffle Beef Burger",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop",
      category: "Burgers"
    },
    rating: 5,
    review: "Absolutely incredible! The truffle flavor was perfectly balanced and the beef was cooked to exactly medium rare as requested. Will definitely order this again.",
    reviewImages: ["https://images.unsplash.com/photo-1594212586048-7fa09a259929?q=80&w=300&auto=format&fit=crop"],
    sentiment: "positive",
    status: "approved",
    createdAt: "2023-10-26T14:30:00Z",
    orderId: "ORD-92842",
    adminReply: "Thank you so much Michael! We take pride in our truffle burgers."
  },
  {
    id: "REV-1002",
    customer: {
      name: "Emma Davis",
      avatar: "https://i.pravatar.cc/150?u=emma",
      email: "emma.d@example.com"
    },
    food: {
      id: "f8",
      name: "Chocolate Lava Cake",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=150&auto=format&fit=crop",
      category: "Desserts"
    },
    rating: 4,
    review: "The cake was delicious and gooey inside. I just wish the portion was a little bit bigger for the price.",
    reviewImages: [],
    sentiment: "positive",
    status: "approved",
    createdAt: "2023-10-26T15:15:00Z",
    orderId: "ORD-92845",
    adminReply: null
  },
  {
    id: "REV-1003",
    customer: {
      name: "Alex Turner",
      avatar: "https://i.pravatar.cc/150?u=alex",
      email: "alex.t@example.com"
    },
    food: {
      id: "f1",
      name: "Spicy Tuna Roll",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=150&auto=format&fit=crop",
      category: "Sushi"
    },
    rating: 2,
    review: "The delivery took way too long and the sushi was warm by the time it arrived. Very disappointed this time around.",
    reviewImages: [],
    sentiment: "negative",
    status: "pending",
    createdAt: "2023-10-26T16:05:00Z",
    orderId: "ORD-92841",
    adminReply: null
  },
  {
    id: "REV-1004",
    customer: {
      name: "Sophia Martinez",
      avatar: "https://i.pravatar.cc/150?u=sophia",
      email: "sophia.m@example.com"
    },
    food: {
      id: "f11",
      name: "Grilled Salmon",
      image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?q=80&w=150&auto=format&fit=crop",
      category: "Seafood"
    },
    rating: 5,
    review: "Fresh, healthy, and perfectly seasoned. The side of veggies complemented it perfectly.",
    reviewImages: ["https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=300&auto=format&fit=crop"],
    sentiment: "positive",
    status: "approved",
    createdAt: "2023-10-26T18:20:00Z",
    orderId: "ORD-92848",
    adminReply: "Glad you enjoyed the salmon, Sophia! See you next time."
  },
  {
    id: "REV-1005",
    customer: {
      name: "James Wilson",
      avatar: "https://i.pravatar.cc/150?u=james",
      email: "j.wilson@example.com"
    },
    food: {
      id: "f7",
      name: "Margherita Pizza",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a30536?q=80&w=150&auto=format&fit=crop",
      category: "Pizza"
    },
    rating: 3,
    review: "It was okay. The crust was a bit too doughy for my liking, but the sauce was nice and tangy.",
    reviewImages: [],
    sentiment: "neutral",
    status: "pending",
    createdAt: "2023-10-26T19:45:00Z",
    orderId: "ORD-92844",
    adminReply: null
  },
  {
    id: "REV-1006",
    customer: {
      name: "Liam O'Connor",
      avatar: "https://i.pravatar.cc/150?u=liam",
      email: "liam.o@example.com"
    },
    food: {
      id: "f13",
      name: "Beef Tacos",
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=150&auto=format&fit=crop",
      category: "Mexican"
    },
    rating: 5,
    review: "Best tacos in town. Hands down. I order these at least once a week and they never disappoint.",
    reviewImages: [],
    sentiment: "positive",
    status: "approved",
    createdAt: "2023-10-27T12:10:00Z",
    orderId: "ORD-92850",
    adminReply: null
  },
  {
    id: "REV-1007",
    customer: {
      name: "Isabella Rossi",
      avatar: "https://i.pravatar.cc/150?u=isabella",
      email: "isabella.r@example.com"
    },
    food: {
      id: "f5",
      name: "Truffle Mushroom Pasta",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=150&auto=format&fit=crop",
      category: "Italian"
    },
    rating: 1,
    review: "Pasta was completely overcooked and mushy. Very disappointing considering the price.",
    reviewImages: ["https://images.unsplash.com/photo-1621996311210-d87452898863?q=80&w=300&auto=format&fit=crop"],
    sentiment: "negative",
    status: "approved",
    createdAt: "2023-10-27T13:30:00Z",
    orderId: "ORD-92843",
    adminReply: "Hi Isabella, we are terribly sorry about this. We have refunded your order and will speak to the kitchen staff."
  },
  {
    id: "REV-1008",
    customer: {
      name: "Lucas Bennett",
      avatar: "https://i.pravatar.cc/150?u=lucas",
      email: "lucas.b@example.com"
    },
    food: {
      id: "f9",
      name: "Ribeye Steak",
      image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?q=80&w=150&auto=format&fit=crop",
      category: "Steak"
    },
    rating: 5,
    review: "Melt in your mouth perfection. The peppercorn sauce was a great addition.",
    reviewImages: [],
    sentiment: "positive",
    status: "pending",
    createdAt: "2023-10-27T18:50:00Z",
    orderId: "ORD-92846",
    adminReply: null
  },
  {
    id: "REV-1009",
    customer: {
      name: "Mia Patel",
      avatar: "https://i.pravatar.cc/150?u=mia",
      email: "mia.p@example.com"
    },
    food: {
      id: "f12",
      name: "Iced Latte",
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=150&auto=format&fit=crop",
      category: "Drinks"
    },
    rating: 4,
    review: "Great coffee, but they forgot to use oat milk like I requested.",
    reviewImages: [],
    sentiment: "neutral",
    status: "approved",
    createdAt: "2023-10-28T09:15:00Z",
    orderId: "ORD-92849",
    adminReply: "Apologies Mia! We will make sure to double check dairy alternatives next time."
  },
  {
    id: "REV-1010",
    customer: {
      name: "Ethan Kim",
      avatar: "https://i.pravatar.cc/150?u=ethan",
      email: "ethan.k@example.com"
    },
    food: {
      id: "f3",
      name: "Truffle Beef Burger",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop",
      category: "Burgers"
    },
    rating: 5,
    review: "Juicy, flavorful, and massive! Best burger I've had in a long time.",
    reviewImages: [],
    sentiment: "positive",
    status: "approved",
    createdAt: "2023-10-28T13:40:00Z",
    orderId: "ORD-92842",
    adminReply: null
  },
  {
    id: "REV-1011",
    customer: {
      name: "Chloe Smith",
      avatar: "https://i.pravatar.cc/150?u=chloe",
      email: "chloe.s@example.com"
    },
    food: {
      id: "f10",
      name: "Caesar Salad",
      image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=150&auto=format&fit=crop",
      category: "Salads"
    },
    rating: 2,
    review: "Lettuce was a bit wilted and there was barely any dressing.",
    reviewImages: [],
    sentiment: "negative",
    status: "pending",
    createdAt: "2023-10-28T14:20:00Z",
    orderId: "ORD-92847",
    adminReply: null
  },
  {
    id: "REV-1012",
    customer: {
      name: "Daniel Green",
      avatar: "https://i.pravatar.cc/150?u=daniel",
      email: "daniel.g@example.com"
    },
    food: {
      id: "f14",
      name: "Guacamole",
      image: "https://images.unsplash.com/photo-1615486171448-4fd133d1c97a?q=80&w=150&auto=format&fit=crop",
      category: "Mexican"
    },
    rating: 5,
    review: "So fresh! You can tell they make it to order.",
    reviewImages: [],
    sentiment: "positive",
    status: "approved",
    createdAt: "2023-10-28T19:00:00Z",
    orderId: "ORD-92850",
    adminReply: null
  },
  {
    id: "REV-1013",
    customer: {
      name: "Amelia White",
      avatar: "https://i.pravatar.cc/150?u=amelia",
      email: "amelia.w@example.com"
    },
    food: {
      id: "f2",
      name: "Miso Soup",
      image: "https://images.unsplash.com/photo-1616499370213-9118c7c94541?q=80&w=150&auto=format&fit=crop",
      category: "Sushi"
    },
    rating: 4,
    review: "Comforting and warm. A classic done right.",
    reviewImages: [],
    sentiment: "positive",
    status: "rejected",
    createdAt: "2023-10-29T11:15:00Z",
    orderId: "ORD-92841",
    adminReply: null
  },
  {
    id: "REV-1014",
    customer: {
      name: "Oliver King",
      avatar: "https://i.pravatar.cc/150?u=oliver",
      email: "oliver.k@example.com"
    },
    food: {
      id: "f8",
      name: "Chocolate Lava Cake",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=150&auto=format&fit=crop",
      category: "Desserts"
    },
    rating: 5,
    review: "Heaven on a plate! The lava center was perfect.",
    reviewImages: [],
    sentiment: "positive",
    status: "pending",
    createdAt: "2023-10-29T20:30:00Z",
    orderId: "ORD-92845",
    adminReply: null
  },
  {
    id: "REV-1015",
    customer: {
      name: "Zoe Lee",
      avatar: "https://i.pravatar.cc/150?u=zoe",
      email: "zoe.l@example.com"
    },
    food: {
      id: "f6",
      name: "Garlic Bread",
      image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=150&auto=format&fit=crop",
      category: "Italian"
    },
    rating: 3,
    review: "A bit too hard around the edges, but good flavor.",
    reviewImages: [],
    sentiment: "neutral",
    status: "approved",
    createdAt: "2023-10-30T13:45:00Z",
    orderId: "ORD-92843",
    adminReply: null
  }
];
