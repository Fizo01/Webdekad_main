"use client";

import Image from "next/image";
import { userProfile } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { QrCode, Nfc, Bluetooth } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SharePage() {
  const { toast } = useToast();
  const qrCodeImage = PlaceHolderImages.find(img => img.id === 'qr_code');

  const handleShare = (method: 'NFC' | 'Bluetooth') => {
    toast({
      title: `Sharing via ${method}...`,
      description: `Hold your device near the other person's.`,
    });

    setTimeout(() => {
        toast({
          title: "Connection Successful!",
          description: "You've made a new connection.",
        });
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col p-4 md:p-6">
      <header className="text-center">
        <h1 className="text-2xl font-bold">Exchange Card</h1>
        <p className="text-muted-foreground">Share your digital business card with others.</p>
      </header>
      
      <div className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-sm">
          <CardContent className="pt-6 flex flex-col items-center text-center">
            <Avatar className="h-16 w-16 mb-2">
              <AvatarImage src={userProfile.avatarUrl} alt={userProfile.name} data-ai-hint={userProfile.avatarHint}/>
              <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h2 className="font-semibold">{userProfile.name}</h2>
            <p className="text-sm text-muted-foreground">{userProfile.professional.title}</p>
            
            {qrCodeImage && (
              <div className="my-6 rounded-lg overflow-hidden border p-2 bg-white">
                <Image
                  src={qrCodeImage.imageUrl}
                  alt="QR Code"
                  width={200}
                  height={200}
                  data-ai-hint={qrCodeImage.imageHint}
                />
              </div>
            )}
            
            <p className="text-xs text-muted-foreground">Scan this code to connect</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
         <h3 className="text-center font-medium text-muted-foreground">Or share via...</h3>
         <div className="grid grid-cols-2 gap-4">
            <Button size="lg" variant="outline" onClick={() => handleShare('NFC')}>
                <Nfc className="mr-2 h-5 w-5" />
                NFC
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleShare('Bluetooth')}>
                <Bluetooth className="mr-2 h-5 w-5" />
                Bluetooth
            </Button>
         </div>
      </div>
    </div>
  );
}
