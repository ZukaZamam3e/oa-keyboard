import { Box } from "@mui/material";
import { CharacterKey } from "../Common/CharacterKey";
import { Key } from "../Common/Key";
import { FKSpecialKeys } from "./FKSpecialKeys";
import { useState } from "react";
import { FKCopyClear } from "./FKCopyClear";
import { FKLeftRight } from "./FKLeftRight";
import { MessageDisplay } from "../Common/MessageDisplay";

export const FullKeyboard = () => {
  const [shiftActive, setShiftActive] = useState(false);
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [message, setMessage] = useState("");
  const [cursorPosition, setCursorPosition] = useState(0);

  const numberRowKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  const topRowKeys = ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"];
  const middleRowKeys = ["a", "s", "d", "f", "g", "h", "j", "k", "l"];
  const bottomRowKeys = ["z", "x", "c", "v", "b", "n", "m"];
  const punctuationTopKeys = [".", ",", "!", "?", ";", ":", "-", "_", "@"];
  const punctuationBottomKeys = ["#", "$", "%", "^", "&", "*", "(", ")"];

  const characterKeys = [
    { type: "top", keys: topRowKeys },
    { type: "middle", keys: middleRowKeys },
    { type: "bottom", keys: bottomRowKeys },
  ];

  const sxRowKeys = {
    width: "100%",
    display: "grid",
    columnGap: "var(--grid-gap)",
    rowGap: "var(--grid-gap)",
    paddingTop: "var(--grid-gap)",
  };

  const onKeyClick = (key: string) => {
    const finalKey = shiftActive || capsLockActive ? key.toUpperCase() : key;
    setMessage(
      (prev) =>
        prev.slice(0, cursorPosition) + finalKey + prev.slice(cursorPosition)
    );
    setCursorPosition((prev) => prev + 1);

    if (shiftActive) {
      setShiftActive(false);
    }
  };

  const onSpaceClick = () => {
    setMessage(
      (prev) => prev.slice(0, cursorPosition) + " " + prev.slice(cursorPosition)
    );
    setCursorPosition((prev) => prev + 1);
  };

  const onBackspaceClick = () => {
    if (cursorPosition > 0) {
      setMessage(
        (prev) => prev.slice(0, cursorPosition - 1) + prev.slice(cursorPosition)
      );
      setCursorPosition((prev) => prev - 1);
    }
  };

  const onShiftClick = () => {
    setShiftActive(!shiftActive);

    if (capsLockActive) {
      setCapsLockActive(false);
    }
  };

  const onCapsClick = () => {
    setCapsLockActive(!capsLockActive);

    if (shiftActive) {
      setShiftActive(false);
    }
  };

  const onCopyClick = () => {
    navigator.clipboard.writeText(message);
  };

  const onClearClick = () => {
    setMessage("");
    setCursorPosition(0);
  };

  const onCursorLeft = () => {
    setCursorPosition((prev) => Math.max(0, prev - 1));
  };

  const onCursorRight = () => {
    setCursorPosition((prev) => Math.min(message.length, prev + 1));
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100vw",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <MessageDisplay message={message} cursorPosition={cursorPosition} />
      <div
        style={{
          ...sxRowKeys,
          gridTemplateColumns: `repeat(${numberRowKeys.length}, 1fr)`,
        }}
      >
        {numberRowKeys.map((key) => (
          <Key key={key} label={key} onClick={() => onKeyClick(key)} />
        ))}
      </div>
      <div>
        {characterKeys.map((row) => (
          <div
            key={row.type}
            style={{
              ...sxRowKeys,
              gridTemplateColumns: `repeat(${row.keys.length}, 1fr)`,
            }}
          >
            {row.keys.map((key) => (
              <CharacterKey
                key={key}
                label={key}
                onClick={() => onKeyClick(key)}
                isUppercase={shiftActive || capsLockActive}
              />
            ))}
          </div>
        ))}
      </div>
      <div
        style={{
          ...sxRowKeys,
          gridTemplateColumns: `repeat(${punctuationTopKeys.length}, 1fr)`,
        }}
      >
        {punctuationTopKeys.map((key) => (
          <Key key={key} label={key} onClick={() => onKeyClick(key)} />
        ))}
      </div>
      <div
        style={{
          ...sxRowKeys,
          gridTemplateColumns: `repeat(${punctuationBottomKeys.length}, 1fr)`,
        }}
      >
        {punctuationBottomKeys.map((key) => (
          <Key key={key} label={key} onClick={() => onKeyClick(key)} />
        ))}
      </div>
      <FKSpecialKeys
        onSpaceClick={onSpaceClick}
        onBackspaceClick={onBackspaceClick}
        onShiftClick={onShiftClick}
        onCapsClick={onCapsClick}
        shiftActive={shiftActive}
        capsLockActive={capsLockActive}
      />
      <FKCopyClear onCopyClick={onCopyClick} onClearClick={onClearClick} />
      <FKLeftRight onLeftClick={onCursorLeft} onRightClick={onCursorRight} />
    </Box>
  );
};
