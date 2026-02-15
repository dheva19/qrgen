'use client';
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { useQRCode } from 'next-qrcode'
import { useState, useRef } from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

import { SaveHistory } from "../history/page";

export default function Generate(){
    const { Image : QRImage } = useQRCode()
    const [content, setContent] = useState<string>('');
    const contentInput = useRef<HTMLTextAreaElement | null>(null);
    const qrContainerRef = useRef<HTMLDivElement>(null);

    const handleGenerate = () => {
        if(contentInput.current){
            setContent(contentInput.current.value);
            SaveHistory(contentInput.current.value);
        }
    }

    const downloadQRCode = () => {
        const imgElement = qrContainerRef.current?.querySelector('img');
    
    if (imgElement && imgElement.src) {
        const imageUrl = imgElement.src;
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `qrcode-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        console.error("Gambar QR Code tidak ditemukan di dalam container.");
        alert("Gambar belum siap, silakan coba lagi.");
    }
    };
    
    return (
        <section className="w-80 z-20" >
            <div className="mb-3">
                <Label htmlFor="url" className="text-muted-foreground mb-3">Insert text or url</Label>
                <Textarea id="url" placeholder="https://exampple.com" ref={contentInput}></Textarea>
            </div>
            <Button onClick={handleGenerate} variant={"default"} className="w-full cursor-pointer py-5">Generate</Button>
            {
                content && <Dialog onOpenChange={() => setContent('')} open>
                <DialogContent>
                    <DialogHeader>
                    <DialogTitle className="text-center">Result</DialogTitle>
                    <DialogDescription className="text-center">
                        {content}
                    </DialogDescription>
                    </DialogHeader>
                    <div className="w-full flex flex-col items-center justify-center gap-7">
                        <div ref={qrContainerRef} className="w-fit h-fit">
                            <QRImage
                            text={content}
                            options={{
                                    type: 'image/jpeg',
                                    quality: 0.3,
                                    errorCorrectionLevel: 'M',
                                    margin: 3,
                                    scale: 4,
                                    width: 200,
                                    color: {
                                    dark: '#0000',
                                    light: '#ffff',
                                    },
                                }}
                            />
                        </div>
                        <div className="w-full grid grid-cols-12 gap-2">
                            <Button onClick={downloadQRCode} variant={'default'} className=" col-span-12 md:col-span-6 cursor-pointer">Download</Button>
                            <Button onClick={() => setContent('')} variant={'outline'} className=" col-span-12 md:col-span-6 cursor-pointer">Close</Button>
                        </div>
                        </div>
                </DialogContent>
                </Dialog>
            }
        </section>
    )
}