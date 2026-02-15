'use client';
import { usePathname } from "next/navigation";

export default function Header(){
    const path = usePathname();
    return <header className="fixed top-20 left-1/2 -translate-x-1/2 uppercase text-2xl font-bold">
        <h3>{path.replace('/', '')}</h3>
    </header>
}