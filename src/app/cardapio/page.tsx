import type { Metadata } from "next";
import Cardapio from "@/components/Cardapio";

export const metadata: Metadata = { title: "Cardápio", description: "Cardápio completo do Nohar Steak House: entradas, carnes, pratos, drinks e bebidas." };

export default function Page() { return <Cardapio />; }
