import { Search } from "lucide-react";
import { Wrapper } from "./SearchBar.styles";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <Wrapper>
      <Search />
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </Wrapper>
  );
}

export default SearchBar;