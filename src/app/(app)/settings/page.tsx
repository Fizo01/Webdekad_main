"use client";

import Header from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="h-full flex flex-col">
      <Header title="Settings" backHref="/profile" />
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Privacy Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-1">
                <Label htmlFor="fast-mode">Fast Mode</Label>
                <p className="text-xs text-muted-foreground">
                  Automatically accept connection requests via NFC.
                </p>
              </div>
              <Switch id="fast-mode" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-1">
                <Label htmlFor="strict-mode">Strict Mode</Label>
                <p className="text-xs text-muted-foreground">
                  Require confirmation for every card exchange.
                </p>
              </div>
              <Switch id="strict-mode" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Profile Visibility</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="show-professional" className="flex-1">
                Show Professional Profile by Default
              </Label>
              <Switch id="show-professional" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="discoverable" className="flex-1">
                Allow others to find me via search
              </Label>
              <Switch id="discoverable" defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
