import { useRef, useCallback, useState, useEffect } from "react";
import { useMotionValue, animate } from "framer-motion";

const GAP = 24;

const getCardsVisible = (width: number) => {
  if (width < 480) return 1.15;  
  if (width < 768) return 2.15;  
  return 3.5;                     
};

export const useServicesCarousel = (totalItems: number) => {
  const [current, setCurrent] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(3.5);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const currentRef = useRef(0);

  const maxIndex = Math.max(0, totalItems - Math.floor(cardsVisible));

  const measureCardWidth = useCallback(() => {
    if (!trackRef.current) return 0;
    const containerWidth = trackRef.current.offsetWidth;
    const visible = getCardsVisible(containerWidth);
    setCardsVisible(visible);
    const w = (containerWidth - GAP * (visible - 1)) / visible;
    setCardWidth(w);
    return w;
  }, []);

  useEffect(() => {
    measureCardWidth();
    const observer = new ResizeObserver(measureCardWidth);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [measureCardWidth]);

  const snapTo = useCallback((idx: number) => {
    const next = Math.max(0, Math.min(idx, maxIndex));
    setCurrent(next);
    currentRef.current = next;
    animate(x, -(next * (cardWidth + GAP)), { type: "spring", stiffness: 300, damping: 35 });
  }, [maxIndex, x, cardWidth]);

  const onDragEnd = useCallback((_: never, info: { offset: { x: number }; velocity: { x: number } }) => {
    const threshold = cardWidth * 0.25;
    let next = currentRef.current;
    if (info.offset.x < -threshold || info.velocity.x < -500) next += 1;
    else if (info.offset.x > threshold || info.velocity.x > 500) next -= 1;
    snapTo(next);
  }, [cardWidth, snapTo]);

  return { current, maxIndex, trackRef, x, GAP, cardWidth, snapTo, onDragEnd };
};