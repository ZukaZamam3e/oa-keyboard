import { Button } from "@mui/material";

interface KeyProps {
  label: string;
  onClick?: () => void;
}

export const Key = ({ label, onClick }: KeyProps) => {
  const sxKey = {
    //width: 100 / numberRowKeys.length + "%",
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
    textTransform: "none",
    minWidth: "var(--button-min-width)",
    padding: "var(--button-padding)",
  };
  return (
    <Button style={sxKey} variant="outlined" onClick={onClick}>
      {label}
    </Button>
  );
};
