export const orders = [
  {
    orderId: "ORD-92841",
    customer: {
      name: "Sarah Jenkins",
      email: "sarah.j@example.com",
      phone: "+1 234 567 8901",
      avatar: "https://i.pravatar.cc/150?u=sarah",
      loyaltyLevel: "Gold",
      previousOrders: 14,
      totalSpending: 450.50,
      favoriteCategory: "Sushi",
      deliveryAddress: "124 Cherry Lane, Downtown Apt 4B"
    },
    items: [
      {
        foodId: "f1",
        foodName: "Spicy Tuna Roll",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=150&auto=format&fit=crop",
        quantity: 2,
        unitPrice: 12.99,
        subtotal: 25.98,
        customizationNotes: "Extra spicy mayo on the side"
      },
      {
        foodId: "f2",
        foodName: "Miso Soup",
        image: "https://images.unsplash.com/photo-1616499370213-9118c7c94541?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 4.50,
        subtotal: 4.50,
        customizationNotes: ""
      }
    ],
    billing: {
      subtotal: 30.48,
      tax: 2.44,
      deliveryFee: 3.00,
      couponDiscount: 0,
      aiDiscount: 1.50,
      totalAmount: 34.42
    },
    status: "preparing",
    paymentStatus: "paid",
    paymentMethod: "Card",
    orderType: "Delivery",
    tableNumber: null,
    estimatedDeliveryTime: "45 mins",
    createdAt: "2023-10-25T14:30:00Z",
    updatedAt: "2023-10-25T14:35:00Z",
    assignedRider: {
      name: "Mike Tyson",
      phone: "+1 555 123 4567",
      distance: "2.4 km"
    },
    assignedChef: {
      name: "Chef Kenji",
      station: "Sushi Bar",
      estimatedCookingTime: "15 mins",
      priorityLevel: "High",
      currentProgress: 60
    }
  },
  {
    orderId: "ORD-92842",
    customer: {
      name: "David Chen",
      email: "d.chen@example.com",
      phone: "+1 987 654 3210",
      avatar: "https://i.pravatar.cc/150?u=david",
      loyaltyLevel: "Silver",
      previousOrders: 5,
      totalSpending: 120.00,
      favoriteCategory: "Burgers",
      deliveryAddress: "88 Tech Park Drive"
    },
    items: [
      {
        foodId: "f3",
        foodName: "Truffle Beef Burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 16.99,
        subtotal: 16.99,
        customizationNotes: "No pickles, medium rare"
      },
      {
        foodId: "f4",
        foodName: "Sweet Potato Fries",
        image: "https://images.unsplash.com/photo-1579737190001-f2f6a7071db1?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 6.99,
        subtotal: 6.99,
        customizationNotes: ""
      }
    ],
    billing: {
      subtotal: 23.98,
      tax: 1.92,
      deliveryFee: 0,
      couponDiscount: 5.00,
      aiDiscount: 0,
      totalAmount: 20.90
    },
    status: "pending",
    paymentStatus: "pending",
    paymentMethod: "Cash on Delivery",
    orderType: "Takeaway",
    tableNumber: null,
    estimatedDeliveryTime: "20 mins",
    createdAt: "2023-10-25T14:45:00Z",
    updatedAt: "2023-10-25T14:45:00Z",
    assignedRider: null,
    assignedChef: {
      name: "Chef Gordon",
      station: "Grill",
      estimatedCookingTime: "10 mins",
      priorityLevel: "Medium",
      currentProgress: 0
    }
  },
  {
    orderId: "ORD-92843",
    customer: {
      name: "Emily Clark",
      email: "emily.c@example.com",
      phone: "+1 456 789 0123",
      avatar: "https://i.pravatar.cc/150?u=emily",
      loyaltyLevel: "Platinum",
      previousOrders: 32,
      totalSpending: 1250.75,
      favoriteCategory: "Italian",
      deliveryAddress: ""
    },
    items: [
      {
        foodId: "f5",
        foodName: "Truffle Mushroom Pasta",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=150&auto=format&fit=crop",
        quantity: 2,
        unitPrice: 18.50,
        subtotal: 37.00,
        customizationNotes: ""
      },
      {
        foodId: "f6",
        foodName: "Garlic Bread",
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 5.50,
        subtotal: 5.50,
        customizationNotes: ""
      }
    ],
    billing: {
      subtotal: 42.50,
      tax: 3.40,
      deliveryFee: 0,
      couponDiscount: 0,
      aiDiscount: 4.25,
      totalAmount: 41.65
    },
    status: "ready",
    paymentStatus: "paid",
    paymentMethod: "Card",
    orderType: "Dine In",
    tableNumber: "12",
    estimatedDeliveryTime: "Ready",
    createdAt: "2023-10-25T14:00:00Z",
    updatedAt: "2023-10-25T14:20:00Z",
    assignedRider: null,
    assignedChef: {
      name: "Chef Mario",
      station: "Pasta Station",
      estimatedCookingTime: "0 mins",
      priorityLevel: "Normal",
      currentProgress: 100
    }
  },
  {
    orderId: "ORD-92844",
    customer: {
      name: "James Wilson",
      email: "j.wilson@example.com",
      phone: "+1 321 654 0987",
      avatar: "https://i.pravatar.cc/150?u=james",
      loyaltyLevel: "New",
      previousOrders: 0,
      totalSpending: 0,
      favoriteCategory: "Pizza",
      deliveryAddress: "45 West Ave, Apt 2"
    },
    items: [
      {
        foodId: "f7",
        foodName: "Margherita Pizza",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a30536?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 14.00,
        subtotal: 14.00,
        customizationNotes: "Extra cheese"
      }
    ],
    billing: {
      subtotal: 14.00,
      tax: 1.12,
      deliveryFee: 4.50,
      couponDiscount: 0,
      aiDiscount: 0,
      totalAmount: 19.62
    },
    status: "out_for_delivery",
    paymentStatus: "paid",
    paymentMethod: "Bkash",
    orderType: "Delivery",
    tableNumber: null,
    estimatedDeliveryTime: "10 mins",
    createdAt: "2023-10-25T13:45:00Z",
    updatedAt: "2023-10-25T14:30:00Z",
    assignedRider: {
      name: "Ali Khan",
      phone: "+1 555 987 6543",
      distance: "0.8 km"
    },
    assignedChef: {
      name: "Chef Luigi",
      station: "Pizza Oven",
      estimatedCookingTime: "0 mins",
      priorityLevel: "Normal",
      currentProgress: 100
    }
  },
  {
    orderId: "ORD-92845",
    customer: {
      name: "Maria Garcia",
      email: "m.garcia@example.com",
      phone: "+1 888 777 6666",
      avatar: "https://i.pravatar.cc/150?u=maria",
      loyaltyLevel: "Bronze",
      previousOrders: 3,
      totalSpending: 85.20,
      favoriteCategory: "Desserts",
      deliveryAddress: "1200 Sunset Blvd"
    },
    items: [
      {
        foodId: "f8",
        foodName: "Chocolate Lava Cake",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=150&auto=format&fit=crop",
        quantity: 2,
        unitPrice: 8.50,
        subtotal: 17.00,
        customizationNotes: "Add vanilla ice cream"
      }
    ],
    billing: {
      subtotal: 17.00,
      tax: 1.36,
      deliveryFee: 2.50,
      couponDiscount: 0,
      aiDiscount: 0,
      totalAmount: 20.86
    },
    status: "confirmed",
    paymentStatus: "paid",
    paymentMethod: "Card",
    orderType: "Delivery",
    tableNumber: null,
    estimatedDeliveryTime: "30 mins",
    createdAt: "2023-10-25T14:50:00Z",
    updatedAt: "2023-10-25T14:52:00Z",
    assignedRider: null,
    assignedChef: {
      name: "Chef Pierre",
      station: "Dessert Station",
      estimatedCookingTime: "12 mins",
      priorityLevel: "Low",
      currentProgress: 10
    }
  },
  {
    orderId: "ORD-92846",
    customer: {
      name: "Robert Taylor",
      email: "robert.t@example.com",
      phone: "+1 222 333 4444",
      avatar: "https://i.pravatar.cc/150?u=robert",
      loyaltyLevel: "Gold",
      previousOrders: 18,
      totalSpending: 600.00,
      favoriteCategory: "Steak",
      deliveryAddress: ""
    },
    items: [
      {
        foodId: "f9",
        foodName: "Ribeye Steak",
        image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 35.00,
        subtotal: 35.00,
        customizationNotes: "Medium rare, peppercorn sauce"
      }
    ],
    billing: {
      subtotal: 35.00,
      tax: 2.80,
      deliveryFee: 0,
      couponDiscount: 0,
      aiDiscount: 0,
      totalAmount: 37.80
    },
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "Card",
    orderType: "Dine In",
    tableNumber: "5",
    estimatedDeliveryTime: "Delivered",
    createdAt: "2023-10-25T12:00:00Z",
    updatedAt: "2023-10-25T12:45:00Z",
    assignedRider: null,
    assignedChef: {
      name: "Chef Gordon",
      station: "Grill",
      estimatedCookingTime: "0 mins",
      priorityLevel: "Normal",
      currentProgress: 100
    }
  },
  {
    orderId: "ORD-92847",
    customer: {
      name: "Linda Lee",
      email: "linda.lee@example.com",
      phone: "+1 444 555 6666",
      avatar: "https://i.pravatar.cc/150?u=linda",
      loyaltyLevel: "Silver",
      previousOrders: 7,
      totalSpending: 210.00,
      favoriteCategory: "Salads",
      deliveryAddress: "77 Health Way, Suite 100"
    },
    items: [
      {
        foodId: "f10",
        foodName: "Caesar Salad",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 10.50,
        subtotal: 10.50,
        customizationNotes: "Dressing on the side"
      }
    ],
    billing: {
      subtotal: 10.50,
      tax: 0.84,
      deliveryFee: 2.00,
      couponDiscount: 0,
      aiDiscount: 1.00,
      totalAmount: 12.34
    },
    status: "cancelled",
    paymentStatus: "refunded",
    paymentMethod: "Card",
    orderType: "Delivery",
    tableNumber: null,
    estimatedDeliveryTime: "Cancelled",
    createdAt: "2023-10-25T14:10:00Z",
    updatedAt: "2023-10-25T14:15:00Z",
    assignedRider: null,
    assignedChef: null
  },
  {
    orderId: "ORD-92848",
    customer: {
      name: "Tom Hanks",
      email: "tom.h@example.com",
      phone: "+1 999 888 7777",
      avatar: "https://i.pravatar.cc/150?u=tom",
      loyaltyLevel: "Platinum",
      previousOrders: 40,
      totalSpending: 1800.00,
      favoriteCategory: "Seafood",
      deliveryAddress: "10 Ocean Drive"
    },
    items: [
      {
        foodId: "f11",
        foodName: "Grilled Salmon",
        image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?q=80&w=150&auto=format&fit=crop",
        quantity: 2,
        unitPrice: 22.00,
        subtotal: 44.00,
        customizationNotes: "Extra lemon"
      }
    ],
    billing: {
      subtotal: 44.00,
      tax: 3.52,
      deliveryFee: 0,
      couponDiscount: 10.00,
      aiDiscount: 0,
      totalAmount: 37.52
    },
    status: "preparing",
    paymentStatus: "paid",
    paymentMethod: "Card",
    orderType: "Delivery",
    tableNumber: null,
    estimatedDeliveryTime: "50 mins",
    createdAt: "2023-10-25T14:40:00Z",
    updatedAt: "2023-10-25T14:45:00Z",
    assignedRider: null,
    assignedChef: {
      name: "Chef Kenji",
      station: "Seafood",
      estimatedCookingTime: "20 mins",
      priorityLevel: "High",
      currentProgress: 40
    }
  },
  {
    orderId: "ORD-92849",
    customer: {
      name: "Nancy Drew",
      email: "nancy.d@example.com",
      phone: "+1 666 555 4444",
      avatar: "https://i.pravatar.cc/150?u=nancy",
      loyaltyLevel: "New",
      previousOrders: 1,
      totalSpending: 15.00,
      favoriteCategory: "Drinks",
      deliveryAddress: ""
    },
    items: [
      {
        foodId: "f12",
        foodName: "Iced Latte",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=150&auto=format&fit=crop",
        quantity: 2,
        unitPrice: 5.00,
        subtotal: 10.00,
        customizationNotes: "Oat milk"
      }
    ],
    billing: {
      subtotal: 10.00,
      tax: 0.80,
      deliveryFee: 0,
      couponDiscount: 0,
      aiDiscount: 0,
      totalAmount: 10.80
    },
    status: "ready",
    paymentStatus: "pending",
    paymentMethod: "Cash on Delivery",
    orderType: "Takeaway",
    tableNumber: null,
    estimatedDeliveryTime: "Ready",
    createdAt: "2023-10-25T14:55:00Z",
    updatedAt: "2023-10-25T15:00:00Z",
    assignedRider: null,
    assignedChef: {
      name: "Barista Joe",
      station: "Drinks",
      estimatedCookingTime: "0 mins",
      priorityLevel: "Normal",
      currentProgress: 100
    }
  },
  {
    orderId: "ORD-92850",
    customer: {
      name: "Chris Evans",
      email: "c.evans@example.com",
      phone: "+1 777 888 9999",
      avatar: "https://i.pravatar.cc/150?u=chris",
      loyaltyLevel: "Gold",
      previousOrders: 15,
      totalSpending: 550.00,
      favoriteCategory: "Mexican",
      deliveryAddress: "55 Marvel St"
    },
    items: [
      {
        foodId: "f13",
        foodName: "Beef Tacos",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=150&auto=format&fit=crop",
        quantity: 3,
        unitPrice: 4.50,
        subtotal: 13.50,
        customizationNotes: "Extra salsa"
      },
      {
        foodId: "f14",
        foodName: "Guacamole",
        image: "https://images.unsplash.com/photo-1615486171448-4fd133d1c97a?q=80&w=150&auto=format&fit=crop",
        quantity: 1,
        unitPrice: 6.00,
        subtotal: 6.00,
        customizationNotes: ""
      }
    ],
    billing: {
      subtotal: 19.50,
      tax: 1.56,
      deliveryFee: 3.50,
      couponDiscount: 0,
      aiDiscount: 2.00,
      totalAmount: 22.56
    },
    status: "pending",
    paymentStatus: "paid",
    paymentMethod: "Bkash",
    orderType: "Delivery",
    tableNumber: null,
    estimatedDeliveryTime: "40 mins",
    createdAt: "2023-10-25T15:05:00Z",
    updatedAt: "2023-10-25T15:05:00Z",
    assignedRider: null,
    assignedChef: {
      name: "Chef Maria",
      station: "Mexican",
      estimatedCookingTime: "15 mins",
      priorityLevel: "Normal",
      currentProgress: 0
    }
  }
];
