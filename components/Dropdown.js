import React from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

export const Dropdown = ({ label, name, value, onChange, options }) => {
  return (
    <FormControl fullWidth variant="outlined" size="small">
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <Select
        labelId={`${name}-label`}
        id={`${name}-select`}
        name={name}
        value={value}
        label={label}
        onChange={onChange}
        sx={{
          "& .MuiOutlinedInput-notchedOutline": {
            borderRadius: "13px",
            borderColor: "#d1d5db",
          },
          "& .MuiSelect-select": {
            padding: "17px",
          },
        }}
      >
        {options.map((option, index) => (
          <MenuItem key={index} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
