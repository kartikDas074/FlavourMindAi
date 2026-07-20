'use server'
export const createFood = async (food) => {
    const res = await fetch(`${process.env.SERVER_URL}/foods`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(food),
    });

    return await res.json();
};

export const updateFood = async (id, food) => {
    console.log(id);
    const res = await fetch(`${process.env.SERVER_URL}/foods/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(food),
    });

    return await res.json();
};

export const deleteFood = async (id) => {
    const res = await fetch(`${process.env.SERVER_URL}/foods/${id}`, {
        method: "DELETE",
    });

    return await res.json();
};

export const getFoods = async ({
    page = 1,
    limit = 8,
    search = "",
    category = "",
    status = "",
    featured = "",
    todaySpecial = "",
    minPrice = "",
    maxPrice = "",
    minRating = "",
    maxCalories = "",
    sortBy = "createdAt",
    order = "desc",
}) => {
    const params = new URLSearchParams();

    params.append("page", page);
    params.append("limit", limit);

    if (search) params.append("search", search);

    if (category) params.append("category", category);

    if (status) params.append("status", status);

    if (featured !== "") params.append("featured", featured);

    if (todaySpecial !== "")
        params.append("todaySpecial", todaySpecial);

    if (minPrice) params.append("minPrice", minPrice);

    if (maxPrice) params.append("maxPrice", maxPrice);

    if (minRating) params.append("minRating", minRating);

    if (maxCalories) params.append("maxCalories", maxCalories);

    if (sortBy) params.append("sortBy", sortBy);

    if (order) params.append("order", order);

    const res = await fetch(`${process.env.SERVER_URL}/foods?${params.toString()}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch foods");
    }

    return res.json();
};

export const getSingleFood = async (id) => {
    const res = await fetch(`${process.env.SERVER_URL}/foods/${id}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch food");
    }

    return res.json();
};