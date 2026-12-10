import Input from "../atoms/Input";
import Button from "../atoms/Button";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
};

export default function SearchBar({ value, onChange, onSearch }: Props) {
  return (
    <div className="flex w-full gap-2">
      <Input
        placeholder="Enter car name or brand"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <Button onClick={onSearch}>Search</Button>
    </div>
  );
}
