'use server'
export const createOrder = async (order) => {
    const res = await fetch(`${process.env.SERVER_URL}/orders`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
    });

    return await res.json();
};

export const updateOrder = async (id, order) => {
    const res = await fetch(`${process.env.SERVER_URL}/orders/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
    });

    return await res.json();
};

export const deleteOrder = async (id) => {
    const res = await fetch(`${process.env.SERVER_URL}/orders/${id}`, {
        method: "DELETE",
    });

    return await res.json();
};

export const getOrders = async ({
    page,
    limit,
    search,
    status,
    paymentStatus,
    orderType,
    paymentMethod,
    sort,
}) => {
    const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        search,
        status,
        paymentStatus,
        orderType,
        paymentMethod,
        sort,
    });

    const res = await fetch(
        `${process.env.SERVER_URL}/orders?${params.toString()}`,
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch orders");
    }

    return res.json();
};