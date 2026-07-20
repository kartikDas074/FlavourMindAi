'use server';

export const askFlavourMindAi = async (
    userId,
    question,
    menuList = [],
    history = []
) => {
    try {
        const restaurantInfo = {
            name: "FlavourMind",
            type: "Premium Restaurant",
            description:
                "FlavourMind offers a premium dining experience with delicious foods and modern cuisine.",

            openingHours: {
                monday: "10:00 AM - 11:00 PM",
                tuesday: "10:00 AM - 11:00 PM",
                wednesday: "10:00 AM - 11:00 PM",
                thursday: "10:00 AM - 11:00 PM",
                friday: "10:00 AM - 12:00 AM",
                saturday: "10:00 AM - 12:00 AM",
                sunday: "10:00 AM - 11:00 PM",
            },

            location: "Downtown City Center",

            contact: {
                phone: "+1 234 567 890",
                email: "support@flavourmind.com",
            },
        };

        const restaurantDetails = {
            deliveryAvailable: true,
            deliveryTime: "30-45 Minutes",

            reservationAvailable: true,

            reservationPolicy:
                "Customers can reserve tables through the website.",

            paymentMethods: [
                "Cash",
                "Card",
                "Bkash",
                "Nagad",
            ],

            offers: [
                "20% discount on selected sushi items",
                "Free delivery for orders above $50",
            ],

            customerSupport: "10:00 AM - 11:00 PM",
        };

        const response = await fetch(
            `${process.env.SERVER_URL}/api/chat`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                cache: "no-store",

                body: JSON.stringify({
                    userId,
                    message: question.trim(),
                    history,
                    menuList,
                    restaurantInfo,
                    restaurantDetails,
                }),
            }
        );

        const result = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: result.message || "AI response failed.",
            };
        }

        return result;
    } catch (error) {
        console.error("AI Error:", error);

        return {
            success: false,
            message: error.message || "Something went wrong.",
        };
    }
};