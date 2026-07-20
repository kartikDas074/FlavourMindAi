'use server'
export const getCategories = async () => {
    const res = await fetch(`${process.env.SERVER_URL}/categories`);

    return await res.json();
};

export const createCategory = async (category) => {
    const res = await fetch(`${process.env.SERVER_URL}/categories`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(category),
    });

    return await res.json();
};


export const updateCategory = async (id, category) => {
    const res = await fetch(`${process.env.SERVER_URL}/categories/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(category),
    });

    return await res.json();
};


export const deleteCategory = async (id) => {
    const res = await fetch(`${process.env.SERVER_URL}/categories/${id}`, {
        method: "DELETE",
    });

    return await res.json();
};