'use client';
import { Button } from "@/components/ui/button";
import { ArrowBigRight, QrCode, ScanQrCode } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <>
      <section className="flex flex-col items-center text-center gap-3 mb-7 z-20">
        <QrCode className="bg-accent w-fit h-fit p-3 shadow-lg rounded-xl text-primary" size={70}/> 
        <div>
          <h3 className="text-2xl text-primary font-bold">QR GEN</h3>
          <p className="text-sm text-muted-foreground">Simple QR tools, free and fast generate / scan</p>
        </div>
      </section>
      <section className="flex flex-col items-center text-center gap-3 w-72 z-20">
        <Button onClick={() => router.push('/generate')} className="w-full cursor-pointer py-6 flex justify-between shadow-lg" variant={'default'}>
          <QrCode/>
          Generate QR
          <ArrowBigRight/>
        </Button>
        <Button onClick={() => router.push('/scan')} className="w-full cursor-pointer py-6 flex justify-between shadow-lg" variant={"outline"} >
          <ScanQrCode/>
          Scan QR
          <ArrowBigRight/>
        </Button>
        <p className="text-sm text-muted-foreground">*Data store locally using local storage*</p>
        <p className="text-sm text-muted-foreground absolute bottom-5">Created By <a href="https://github.com/dheva19" className="hover:underline cursor-pointer" target="_blank">@Ardiansyah Dheva</a></p>
      </section>
    </>
  );
}
