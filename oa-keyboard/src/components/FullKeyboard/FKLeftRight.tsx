import { Box, Button } from "@mui/material";

interface FKLeftRightProps {
  onLeftClick?: () => void;
  onRightClick?: () => void;
}

export const FKLeftRight = ({
  onLeftClick,
  onRightClick,
}: FKLeftRightProps) => {
  const sxRowKeys = {
    width: "100%",
    display: "grid",
    columnGap: "5px",
    rowGap: "10px",
    paddingTop: "10px",
    gridTemplateColumns: `repeat(2, 1fr)`,
  };

  const sxKey = {
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
  };

  return (
    <Box sx={{ width: "100%" }}>
      <div style={sxRowKeys}>
        <Button style={sxKey} variant="outlined" onClick={onLeftClick}>
          ←
        </Button>
        <Button style={sxKey} variant="outlined" onClick={onRightClick}>
          →
        </Button>
      </div>
    </Box>
  );
};
