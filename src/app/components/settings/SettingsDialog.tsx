import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Label } from '../ui/label';
import { Settings, AlertCircle } from 'lucide-react';

export function SettingsDialog() {
  try {
    const { language, setLanguage, theme, setTheme } = useSettings();
    const [open, setOpen] = useState(false);
    const [tempLanguage, setTempLanguage] = useState(language);
    const [tempTheme, setTempTheme] = useState(theme);

    const handleSave = () => {
      setLanguage(tempLanguage);
      setTheme(tempTheme);
      setOpen(false);
    };

    const handleCancel = () => {
      setTempLanguage(language);
      setTempTheme(theme);
      setOpen(false);
    };

    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" title="Paramètres">
            <Settings className="h-5 w-5" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Paramètres</DialogTitle>
            <DialogDescription>
              Personnalisez votre expérience
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Language Selection */}
            <div className="space-y-2">
              <Label htmlFor="language">Langue</Label>
              <Select value={tempLanguage} onValueChange={(value: any) => setTempLanguage(value)}>
                <SelectTrigger id="language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="ar">العربية</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Theme Selection */}
            <div className="space-y-2">
              <Label htmlFor="theme">Apparence</Label>
              <Select value={tempTheme} onValueChange={(value: any) => setTempTheme(value)}>
                <SelectTrigger id="theme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">☀️ Clair</SelectItem>
                  <SelectItem value="dark">🌙 Sombre</SelectItem>
                  <SelectItem value="system">🖥️ Système</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleCancel}>
              Annuler
            </Button>
            <Button onClick={handleSave}>
              Enregistrer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  } catch (error) {
    console.error('SettingsDialog error:', error);
    return (
      <Button variant="ghost" size="icon" disabled title="Erreur Paramètres">
        <AlertCircle className="h-5 w-5 text-red-500" />
      </Button>
    );
  }
}
