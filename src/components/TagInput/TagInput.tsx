import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import {
  Wrapper,
  Label,
  InputWrapper,
  Tag,
  TagRemove,
  TagInput as StyledInput,
  Hint,
} from "./TagInput.styles";
import { ErrorText } from "../CustomInput/CustomInput.styles";

interface TagInputProps {
  label: string;
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
}

function TagInput({
  label,
  value,
  onChange,
  placeholder = "Type and press Enter...",
  error,
  hint,
}: TagInputProps) {
  const [inputValue, setInputValue] = useState("");

  const addTag = (raw: string) => {
    const tag = raw.trim();
    if (tag && !value.includes(tag)) {
      onChange([...value, tag]);
    }
    setInputValue("");
  };

  const removeTag = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === "Backspace" && inputValue === "" && value.length > 0) {
      removeTag(value.length - 1);
    }
  };

  return (
    <Wrapper>
      <Label>{label}</Label>
      <InputWrapper $hasError={!!error}>
        {value.map((tag, index) => (
          <Tag key={index}>
            {tag}
            <TagRemove
              type="button"
              onClick={() => removeTag(index)}
              aria-label={`Remove ${tag}`}
            >
              <X size={12} />
            </TagRemove>
          </Tag>
        ))}
        <StyledInput
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => { if (inputValue.trim()) addTag(inputValue); }}
          placeholder={value.length === 0 ? placeholder : ""}
        />
      </InputWrapper>
      {hint && !error && <Hint>{hint}</Hint>}
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
}

export default TagInput;