import { useState, useEffect } from 'react';

const Typewriter = ({
  text,
  speed = 100,
  showCursor = true,
  cursorChar = '_',
  delay = 0,
}: {
  text: string;
  speed?: number;
  showCursor?: boolean;
  cursorChar?: string;
  delay?: number;
}) => {
  const [displayed, setDisplayed] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showCursorState, setShowCursorState] = useState(false);
  const [prevText, setPrevText] = useState(text);

  // Reset the animation when the text changes (state adjustment during render,
  // as recommended by React instead of calling setState inside an effect)
  if (prevText !== text) {
    setPrevText(text);
    setDisplayed('');
    setIsTyping(true);
    setShowCursorState(false);
  }

  useEffect(() => {
    const startTyping = () => {
      setShowCursorState(true);
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          setIsTyping(false);
          setTimeout(() => {
            setShowCursorState(false);
          }, 500);
          clearInterval(interval);
        }
      }, speed);

      return interval;
    };

    let timeoutId: NodeJS.Timeout;
    let intervalId: NodeJS.Timeout;

    if (delay > 0) {
      timeoutId = setTimeout(() => {
        intervalId = startTyping();
      }, delay);
    } else {
      intervalId = startTyping();
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return (
    <span className="relative inline-block">
      {displayed}
      {showCursor && showCursorState && (
        <span
          className={`inline-block ${isTyping ? 'animate-pulse' : 'animate-ping'}`}
          style={{
            animation: isTyping ? 'blink 1s infinite' : 'blink 0.5s infinite',
          }}
        >
          {cursorChar}
        </span>
      )}
      <style jsx>{`
        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </span>
  );
};

export default Typewriter;
