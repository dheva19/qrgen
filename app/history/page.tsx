'use client';
import { Card } from "@/components/ui/card";
import { QrCode } from "lucide-react";
import { useState, useEffect } from "react";

export function SaveHistory(content : string){
    const historyRaw = localStorage.getItem('data-history');
    const history: string[] = historyRaw ? JSON.parse(historyRaw) : [];
    history.push(content);
    localStorage.setItem('data-history', JSON.stringify(history));
}

export default function History(){
    const [data, setData] = useState<string[]>([]);
    useEffect(() => {
        const getLocalStorage = async() =>{
            const history = localStorage.getItem('data-history');
            if(history) setData(JSON.parse(history));
        }   
        getLocalStorage();
    }, []); 

    function clearHistory(){
        localStorage.removeItem('data-history');
        setData([]);
    }

    return (
        <>
            {data.length > 0 && <div className="w-80 z-20 text-end">
                <button onClick={clearHistory} className="mb-3 hover:underline cursor-pointer text-red-500">Delete All</button>
            </div> }
            <div className="w-80 z-20 max-h-2/3 overflow-auto flex flex-col-reverse gap-3">
                {
                data.map((item, index) => (
                    <Card className="p-7 flex flex-row gap-3" key={index}><QrCode/>{item}</Card>
                ))
                }   
            </div>
        </>
    )
}