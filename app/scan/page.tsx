'use client';
import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from 'html5-qrcode';
import { Card } from '@/components/ui/card';
import { Button } from "@/components/ui/button";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "sonner";

export default function CustomScan() {
    const [result, setResult] = useState("");
    const scannerRef = useRef<Html5Qrcode | null>(null);
    const isInitializing = useRef(false);

    useEffect(() => {
        if (isInitializing.current) return;
        isInitializing.current = true;
        scannerRef.current = new Html5Qrcode("reader");

        const startScanner = async () => {
            try {
                await scannerRef.current?.start(
                    { facingMode: "environment" },
                    {
                        fps: 10,
                        qrbox: { width: 250, height: 250 },
                    },
                    (decodedText) => {
                        setResult(decodedText);
                    },
                    () => {
                    }
                );
            } catch (err) {
                console.error("Gagal memulai kamera:", err);
            }
        };

        startScanner();

        return () => {
            if (scannerRef.current && scannerRef.current.isScanning) {
                scannerRef.current.stop()
                    .then(() => {
                        scannerRef.current?.clear();
                    })
                    .catch((err) => console.error("Gagal stop scanner:", err));
            }
        };
    }, []);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(result);
            toast.success("Teks berhasil disalin!");
        } catch (err) {
            toast.error(`Gagal menyalin: ${err}`);
        }
    };
    return (
        <section className="w-full max-w-md z-20">
            <Card className="relative overflow-hidden rounded-2xl">
                <div id="reader" className="w-full h-fit"></div>

                <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                    <p className="text-white text-sm font-medium bg-black/50 px-4 py-2 rounded-full">
                        Posisikan QR di dalam kotak
                    </p>
                </div>

                {result && <Dialog open onOpenChange={() => setResult('')}>
                <DialogContent>
                    <DialogHeader>
                    <DialogTitle className="text-center">Scan Result</DialogTitle>
                    <DialogDescription className="text-center">
                        {result}
                    </DialogDescription>
                        <div className="w-full grid grid-cols-12 gap-2 mt-7">
                            <Button onClick={() => window.location.href=result} variant={'default'} className=" col-span-12 md:col-span-6 cursor-pointer">Open Link</Button>
                            <Button onClick={copyToClipboard} variant={'outline'} className=" col-span-12 md:col-span-6 cursor-pointer">Copy</Button>
                        </div>
                    </DialogHeader>
                </DialogContent>
                </Dialog>}
            </Card>
        </section>
    );
}