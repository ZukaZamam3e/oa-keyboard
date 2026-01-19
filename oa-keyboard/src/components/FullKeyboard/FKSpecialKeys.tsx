import { Box, Button } from "@mui/material";

interface FKSpecialKeysProps {
  onSpaceClick?: () => void;
  onBackspaceClick?: () => void;
  onShiftClick?: () => void;
  onCapsClick?: () => void;
  shiftActive?: boolean;
  capsLockActive?: boolean;
}

export const FKSpecialKeys = ({
  onSpaceClick,
  onBackspaceClick,
  onShiftClick,
  onCapsClick,
  shiftActive,
  capsLockActive,
}: FKSpecialKeysProps) => {
  const sxRowKeys = {
    width: "100%",
    display: "grid",
    columnGap: "var(--grid-gap)",
    rowGap: "var(--grid-gap)",
    paddingTop: "var(--grid-gap)",
    gridTemplateColumns: `repeat(3, 1fr)`,
  };

  const sxSpaceKey = {
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
    gridColumn: "span 3",
  };

  const sxKey = {
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
  };

  const shiftVariant = shiftActive ? "contained" : "outlined";
  const capsVariant = capsLockActive ? "contained" : "outlined";

  return (
    <Box sx={{ width: "100%" }}>
      <div style={sxRowKeys}>
        <Button style={sxSpaceKey} variant="outlined" onClick={onSpaceClick}>
          SPACE
        </Button>
        <Button style={sxKey} variant={shiftVariant} onClick={onShiftClick}>
          SHIFT
        </Button>
        <Button style={sxKey} variant={capsVariant} onClick={onCapsClick}>
          CAPS
        </Button>
        <Button style={sxKey} variant="outlined" onClick={onBackspaceClick}>
          ←
        </Button>
      </div>
    </Box>
  );
};
