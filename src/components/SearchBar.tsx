import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
} 

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = "Search by name, language, or bio..." }) => {
  const [searchValue, setSearchValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue.trim());
  };

  const handleClear = () => {
    setSearchValue("");
    onSearch("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-lg">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder={placeholder} className="pl-10 pr-10" />
        {searchValue && (
          <Button type="button" variant="ghost" size="sm" onClick={handleClear} className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0">
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>
      <Button type="submit" variant="outline">
        Search
      </Button>
    </form>
  );
};


export default SearchBar;