import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import diagramImage from 'figma:asset/81e2157fdd0228678a2a06e7083cad1196b19ae9.png';

export function DiagramSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-center">
                Space Law Knowledge Map
              </CardTitle>
              <p className="text-center text-muted-foreground mt-2">
                Navigate through the comprehensive structure of international and national space law
              </p>
            </CardHeader>
            <CardContent>
              <div className="bg-white rounded-lg p-6 overflow-auto">
                <img 
                  src={diagramImage} 
                  alt="Space Law Hierarchy Diagram" 
                  className="w-full h-auto max-w-full"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                Interactive knowledge map showing the relationships between different areas of space law
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
