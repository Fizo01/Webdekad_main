"use client";

import { useState } from "react";
import Link from "next/link";
import { connections as allConnections } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search } from "lucide-react";

export default function ConnectionsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredConnections = allConnections.filter(
    (conn) =>
      conn.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conn.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conn.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <header className="sticky top-0 z-10 border-b bg-card p-4">
        <h1 className="text-2xl font-bold mb-4">Connections</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search connections..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredConnections.length > 0 ? (
          filteredConnections.map((conn) => (
            <Link key={conn.id} href={`/connections/${conn.id}`} className="block">
              <Card className="hover:bg-secondary transition-colors">
                <CardContent className="p-4 flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                     <AvatarImage src={conn.avatarUrl} alt={conn.name} data-ai-hint={conn.avatarHint} />
                    <AvatarFallback>{conn.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{conn.name}</p>
                    <p className="text-sm text-muted-foreground">{conn.title}</p>
                    <p className="text-xs text-muted-foreground">{conn.company}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No connections found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
