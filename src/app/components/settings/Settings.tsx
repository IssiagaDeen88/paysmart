import { useSettings } from '../../context/SettingsContext';
import { useTranslation } from '../../utils/useTranslation';
import { Layout } from '../layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Globe, Palette } from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const { language, setLanguage, theme, setTheme } = useSettings();
  const t = useTranslation();
  const [tempLanguage, setTempLanguage] = useState(language);
  const [tempTheme, setTempTheme] = useState(theme);

  const handleSave = () => {
    setLanguage(tempLanguage);
    setTheme(tempTheme);
  };

  const handleReset = () => {
    setTempLanguage(language);
    setTempTheme(theme);
  };

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-900">Paramètres</h2>

        {/* Language Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-600" />
              <CardTitle>Langue</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Choisissez la langue de l'interface
            </p>
            <Select value={tempLanguage} onValueChange={(value: any) => setTempLanguage(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fr">🇫🇷 Français</SelectItem>
                <SelectItem value="en">🇬🇧 English</SelectItem>
                <SelectItem value="es">🇪🇸 Español</SelectItem>
                <SelectItem value="ar">🇸🇦 العربية</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500 mt-2">
              Langue actuelle: <strong>{language}</strong>
            </p>
          </CardContent>
        </Card>

        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-indigo-600" />
              <CardTitle>Apparence</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Personnalisez l'apparence de l'application
            </p>
            <Select value={tempTheme} onValueChange={(value: any) => setTempTheme(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">☀️ Clair</SelectItem>
                <SelectItem value="dark">🌙 Sombre</SelectItem>
                <SelectItem value="system">🖥️ Système</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500 mt-2">
              Thème actuel: <strong>{theme}</strong>
            </p>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Aperçu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-100 text-indigo-900 rounded-lg text-sm">
                <strong>Langue:</strong> {tempLanguage.toUpperCase()}
              </div>
              <div className="p-3 bg-purple-100 text-purple-900 rounded-lg text-sm">
                <strong>Thème:</strong> {tempTheme}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-2 pt-4">
          <Button
            onClick={handleSave}
            className="w-full"
            disabled={language === tempLanguage && theme === tempTheme}
          >
            Enregistrer les paramètres
          </Button>
          <Button
            variant="outline"
            onClick={handleReset}
            className="w-full"
            disabled={language === tempLanguage && theme === tempTheme}
          >
            Réinitialiser
          </Button>
        </div>

        {/* Info */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <p className="text-xs text-blue-900">
              💡 Les paramètres sont sauvegardés automatiquement dans votre navigateur.
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
