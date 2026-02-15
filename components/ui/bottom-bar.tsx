'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { History, Home, QrCode, ScanQrCode, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { isDarkTheme, setDarkTheme } from "@/lib/handleTheme";

export default function BottomBar(){
    const [isDark, setIsDark] = useState<boolean>(false);
    const path = usePathname();

    useEffect(() => {
        const handleSavedTheme = async() =>{
            setIsDark(isDarkTheme());
        }
        handleSavedTheme();
    }, [])

    const handleChangeMode = () => {
        setDarkTheme(!isDark);
        setIsDark(!isDark);
    }

    return(
        <nav className={`${path == '/' ? 'hidden' : 'fixed'} bottom-0 md:bottom-10 left-1/2 -translate-x-1/2 bg-accent py-3 px-12 shadow-2xl glass rounded-full z-50`}>
            <ul className="flex items-center gap-7 md:gap-10">
                <li><Link href="/" className="flex flex-col items-center text-primary text-sm"><Home/> Home</Link></li>
                <li><Link href="/generate" className="flex flex-col items-center text-primary text-sm"><QrCode/> Generate</Link></li>
                <li><Link href="/scan" className="flex flex-col items-center text-primary text-sm"><ScanQrCode/> Scan</Link></li>
                <li><Link href="/history" className="flex flex-col items-center text-primary text-sm"><History/> History</Link></li>
                <li><button onClick={handleChangeMode} className="flex flex-col items-center text-primary text-sm cursor-pointer">{ isDark ? <Moon/> : <Sun/>} Theme</button></li>
            </ul>
        </nav>
    )
}