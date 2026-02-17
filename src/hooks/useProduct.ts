"use client";

import { useEffect, useState } from "react";
import { fetchProductById } from "../api/products";

export const useProduct = (id: string) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        fetchProductById(id).then((res) => {
            setData(res);
            setLoading(false);
        });
    }, [id]);

    return { data, loading };
};
