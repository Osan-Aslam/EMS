import { TextField } from "@mui/material";

export const Input = ({ label, name, type = "text", ...props }) => (
  <div className="space-y-1">
    <TextField
      label={label}
      variant="outlined"
      name={name}
      type={type}
      className="w-full py-0 text-sm"
      {...props}
      required
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "13px",
        },
      }}
    />
  </div>
);
