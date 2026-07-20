'use server'
export const createReview = async (review) => {
    const res = await fetch(`${process.env.SERVER_URL}/reviews`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(review),
    });

    return await res.json();
};

export const updateReview = async (id, review) => {
    const res = await fetch(`${process.env.SERVER_URL}/reviews/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(review),
    });

    return await res.json();
};

export const deleteReview = async (id) => {
    const res = await fetch(`${process.env.SERVER_URL}/reviews/${id}`, {
        method: "DELETE",
    });

    return await res.json();
};