"use client";

import { useState } from "react";
import Image from "next/image";
import { userProfile } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { QrCode, Nfc, Bluetooth, Send, ArrowUpCircle, ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";

function SocialIcon({ platform, url }: { platform: string, url: string }) {
  const icons: { [key: string]: React.ReactNode } = {
    linkedin: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>,
    github: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>,
    website: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    twitter: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085 4.93 4.93 0 004.6 3.42 9.86 9.86 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.213 0-.425-.015-.637A9.953 9.953 0 0024 4.59z"/></svg>,
  };
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
      {icons[platform]}
    </a>
  );
}

export default function SharePage() {
  const { toast } = useToast();
  const qrCodeImage = PlaceHolderImages.find(img => img.id === 'qr_code');
  const [isFlipped, setIsFlipped] = useState(false);
  const [view, setView] = useState<'card' | 'send'>('card');

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-300, 300], [50, -50]);
  const rotateY = useTransform(x, [-300, 300], [-50, 50]);

  const handleShare = (method: 'NFC' | 'Bluetooth' | 'Send') => {
    if (method === 'Send') {
        toast({
            title: "Card Sent!",
            description: "Your digital business card has been shared.",
        });
        return;
    }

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

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number; y: number } }) => {
    const swipeThreshold = 50;
    if (Math.abs(info.offset.x) > swipeThreshold && Math.abs(info.offset.y) < swipeThreshold * 2) {
      setIsFlipped(!isFlipped);
    }
    if (info.offset.y < -swipeThreshold && Math.abs(info.offset.x) < swipeThreshold * 2) {
      setView('send');
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: '100vh' },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: '100vh' },
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.8,
  };


  return (
    <motion.div 
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="h-full flex flex-col p-4 md:p-6 overflow-hidden">
        
      <header className="text-center mb-6">
        <h1 className="text-2xl font-bold">Exchange Card</h1>
        <p className="text-muted-foreground">
          {view === 'card' ? 'Swipe left/right to flip, or up to send.' : 'Choose a sharing method.'}
        </p>
      </header>
      
      <div className="flex-1 flex flex-col items-center justify-center">
        <AnimatePresence initial={false}>
          {view === 'card' ? (
            <motion.div
              key="card-view"
              exit={{ y: -600, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, ease: 'easeIn' }}
              className="w-full h-full flex items-center justify-center"
              style={{ perspective: 2000 }}
            >
              <motion.div
                style={{ x, y, rotateX, rotateY, z: 100, transformStyle: "preserve-3d" }}
                drag
                dragElastic={0.18}
                dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                whileTap={{ cursor: "grabbing" }}
                className="w-[300px] h-[500px] cursor-grab relative"
                onDragEnd={handleDragEnd}
              >
                {/* Card Front */}
                <motion.div
                  className="absolute w-full h-full rounded-2xl bg-card shadow-2xl flex flex-col items-center p-8"
                  style={{ backfaceVisibility: "hidden" }}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex flex-col items-center text-center w-full">
                    <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                      <AvatarImage src={userProfile.avatarUrl} alt={userProfile.name} data-ai-hint={userProfile.avatarHint}/>
                      <AvatarFallback>K</AvatarFallback>
                    </Avatar>
                    <h2 className="text-2xl font-bold">Kad</h2>
                    <p className="text-md text-muted-foreground">{userProfile.professional.title}</p>
                    <p className="text-sm text-muted-foreground">{userProfile.professional.company}</p>

                    <div className="flex gap-4 my-6">
                      {userProfile.professional.socialLinks.map(link => (
                          <SocialIcon key={link.platform} platform={link.platform} url={link.url} />
                      ))}
                    </div>

                    <div className="flex flex-col items-center mt-auto">
                      <ArrowUpCircle className="h-6 w-6 text-muted-foreground animate-bounce" />
                      <p className="text-xs text-muted-foreground mt-1">Swipe up to send</p>
                    </div>
                  </div>
                </motion.div>

                {/* Card Back */}
                <motion.div
                  className="absolute w-full h-full rounded-2xl bg-card shadow-2xl flex flex-col items-center justify-center p-8"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  animate={{ rotateY: isFlipped ? 0 : -180 }}
                  transition={{ duration: 0.6 }}
                >
                  {qrCodeImage && (
                    <div className="flex flex-col items-center justify-center gap-4">
                      <div className="rounded-lg overflow-hidden border-4 p-2 bg-white border-primary">
                        <Image
                          src={qrCodeImage.imageUrl}
                          alt="QR Code"
                          width={180}
                          height={180}
                          data-ai-hint={qrCodeImage.imageHint}
                        />
                      </div>
                      <p className="text-sm font-semibold mt-2">Scan to connect</p>
                      <p className="text-xs text-muted-foreground text-center">Compatible with any smartphone camera.</p>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="send-view"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center w-full h-full"
            >
              <div className="w-full max-w-sm p-4 bg-card/50 backdrop-blur-sm border rounded-2xl">
                <div className="space-y-4">
                  <Button size="lg" className="w-full" onClick={() => handleShare('Send')}>
                      <Send className="mr-2 h-5 w-5" />
                      Send Card via App
                  </Button>
                  <div className="grid grid-cols-2 gap-4">
                      <Button size="lg" variant="outline" onClick={() => handleShare('NFC')}>
                          <Nfc className="mr-2 h-5 w-5" />
                          NFC Tap
                      </Button>
                      <Button size="lg" variant="outline" onClick={() => handleShare('Bluetooth')}>
                          <Bluetooth className="mr-2 h-5 w-5" />
                          Bluetooth
                      </Button>
                  </div>
                </div>
              </div>
               <Button variant="ghost" size="sm" className="mt-4 text-muted-foreground" onClick={() => setView('card')}>
                 <ChevronDown className="mr-2 h-4 w-4" /> Go Back
               </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
