import { Label, OptionLabel, Options, Wrapper } from "./RadioGroup.styles";

type RadioOption<T> = {
  label: string;
  value: T;
};

type RadioGroupProps<T> = {
  label?: string;
  name: string;
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  required?: boolean;
};

function RadioGroup<T extends string | number | boolean>({
  label,
  name,
  options,
  value,
  onChange,
  required = false,
}: RadioGroupProps<T>) {
  return (
    <Wrapper>
      {label && <Label>{label}</Label>}

      <Options>
        {options.map((option) => (
          <OptionLabel key={String(option.value)}>
            <input
              type="radio"
              name={name}
              value={String(option.value)}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              required={required}
            />
            {option.label}
          </OptionLabel>
        ))}
      </Options>
    </Wrapper>
  );
}

export default RadioGroup;
