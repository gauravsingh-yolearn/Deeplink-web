"use client";

import { useEffect, useState } from "react";
import { fetchProducts } from "../api/products";

export const useProducts = () => {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts().then((res) => {
            setData(res);
            setLoading(false);
        });
    }, []);

    return { data, loading };
};
