import { Search, Filter } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl mb-6">
            Explore Space Law Worldwide
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground mb-12">
            Access international and national space legislation, stay updated with latest news, and connect with the global space law community
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-full shadow-lg p-2 flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 gap-2 border-b md:border-b-0 md:border-r pb-2 md:pb-0">
              <Search className="h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search laws, treaties, regulations..."
                className="border-0 focus-visible:ring-0 p-0"
              />
            </div>
            
            <div className="flex-1 flex items-center px-4 gap-2 border-b md:border-b-0 md:border-r pb-2 md:pb-0">
              <Filter className="h-5 w-5 text-gray-400" />
              <Select>
                <SelectTrigger className="border-0 focus:ring-0 p-0 h-auto">
                  <SelectValue placeholder="All jurisdictions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="international">International</SelectItem>
                  <SelectItem value="usa">United States</SelectItem>
                  <SelectItem value="eu">European Union</SelectItem>
                  <SelectItem value="china">China</SelectItem>
                  <SelectItem value="russia">Russia</SelectItem>
                  <SelectItem value="japan">Japan</SelectItem>
                  <SelectItem value="india">India</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button size="lg" className="rounded-full px-8">
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
