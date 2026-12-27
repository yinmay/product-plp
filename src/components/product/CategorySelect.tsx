import { FormControl, InputLabel, Select } from "@mui/material";
export function CategorySelect({
  categories,
  value,
  onChange,
}: {
  categories: string[];
  value: string;
  onChange: (category: string) => void;
}) {
  return (
    <FormControl size="small" className="w-full bg-white sm:w-60">
      <InputLabel shrink htmlFor="category">
        Category
      </InputLabel>
      <Select
        native
        id="category"
        label="Category"
        notched
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">All categories</option>
        {categories.map((name) => (
          <option key={name} value={name}>
            {name[0].toUpperCase() + name.slice(1)}
          </option>
        ))}
      </Select>
    </FormControl>
  );
}
