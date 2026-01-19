import { Button } from "@mui/material";

interface KeyProps {
  label: string;
  onClick?: () => void;
  variant?: "outlined" | "contained";
  backgroundColor?: string;
  color?: string;
}

export const Key = ({
  label,
  onClick,
  variant = "outlined",
  backgroundColor = "#000000",
  color = "white",
}: KeyProps) => {
  const sxKey = {
    //width: 100 / numberRowKeys.length + "%",
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
    textTransform: "none",
    minWidth: "var(--button-min-width)",
    padding: "var(--button-padding)",
    backgroundColor: backgroundColor,
    color: color,
  };

  return (
    <Button style={sxKey} variant={variant} onClick={onClick}>
      {label}
    </Button>
  );
};
