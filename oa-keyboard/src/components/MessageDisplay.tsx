import { memo } from "react";

interface MessageDisplayProps {
  message: string;
  cursorPosition: number;
}

export const MessageDisplay = memo(
  ({ message, cursorPosition }: MessageDisplayProps) => {
    const sxMessage = {
      fontSize: "var(--message-font-size)",
      overflowWrap: "break-word" as const,
      wordBreak: "break-word" as const,
    };

    const cursorStyle = {
      display: "inline-block",
      width: "3px",
      height: "var(--cursor-height)",
      backgroundColor: "currentColor",
      marginLeft: "2px",
      animation: "blink 1s step-end infinite",
    };

    return (
      <>
        <style>
          {`
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
        `}
        </style>
        <div style={sxMessage}>
          {message.slice(0, cursorPosition)}
          <span style={cursorStyle}></span>
          {message.slice(cursorPosition)}
        </div>
      </>
    );
  }
);

MessageDisplay.displayName = "MessageDisplay";
