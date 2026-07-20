'use server'

export const saveChat = async ({
    userId,
    text,
    role,
}) => {

    const res = await fetch(
        `${process.env.SERVER_URL}/chat`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                userId,
                text,
                role,
            }),
        }
    );


    if (!res.ok) {
        throw new Error("Failed to save chat");
    }


    return res.json();

};


export const getChat = async (
    userId,
    status
) => {


    const res = await fetch(
        `${process.env.SERVER_URL}/chat/${userId}?status=${status}`,
        {
            cache: "no-store",
        }
    );


    if (!res.ok) {
        throw new Error("Failed to fetch chat");
    }


    return res.json();

};

