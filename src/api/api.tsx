import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
}

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get<{ products: Product[] }>(
    `${BASE_URL}/products`,
    {
      params: {
        limit: 0,
        select: "title,description,category,price,thumbnail",
      },
    },
  );
  return data.products;
};