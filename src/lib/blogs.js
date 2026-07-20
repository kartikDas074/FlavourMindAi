'user server'
export const createBlog = async (blog) => {
    const res = await fetch(`${process.env.SERVER_URL}/blogs`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(blog),
    });

    return await res.json();
};

export const updateBlog = async (id, blog) => {
    const res = await fetch(`${process.env.SERVER_URL}/blogs/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(blog),
    });

    return await res.json();
};

export const deleteBlog = async (id) => {
    const res = await fetch(`${process.env.SERVER_URL}/blogs/${id}`, {
        method: "DELETE",
    });

    return await res.json();
};