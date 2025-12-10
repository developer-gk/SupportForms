import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material'; // type-only import
import { useState } from 'react';

interface Props {
  options: string[];
  onChange: (value: string) => void;
}

const Dropdown = ({ options, onChange }: Props) => {
  const [value, setValue] = useState('');

  const handleChange = (event: SelectChangeEvent<string>) => {
    setValue(event.target.value);
    onChange(event.target.value);
  };

  return (
    <FormControl fullWidth>
      <InputLabel>Select</InputLabel>
      <Select value={value} label="Select" onChange={handleChange}>
        {options.map((opt) => (
          <MenuItem key={opt} value={opt}>{opt}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default Dropdown;
