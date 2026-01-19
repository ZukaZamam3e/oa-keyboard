import { Box, Button } from "@mui/material";

interface FKCopyClearProps {
  onCopyClick?: () => void;
  onClearClick?: () => void;
}

export const FKCopyClear = ({
  onCopyClick,
  onClearClick,
}: FKCopyClearProps) => {
  const sxKey = {
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
    paddingTop: "10px",
  };

  const sxRowKeys = {
    width: "100%",
    display: "grid",
    columnGap: "10px",
    rowGap: "10px",
    paddingTop: "10px",
    gridTemplateColumns: `repeat(2, 1fr)`,
  };

  return (
    <Box sx={{ width: "100%" }}>
      <div style={sxRowKeys}>
        <Button
          style={sxKey}
          variant="outlined"
          onClick={onCopyClick}
          fullWidth
        >
          Copy
        </Button>
        <Button
          style={sxKey}
          variant="outlined"
          onClick={onClearClick}
          fullWidth
        >
          Clear
        </Button>
      </div>
    </Box>
  );
};
