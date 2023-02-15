import {
  Children,
  cloneElement,
  isValidElement,
  PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from "react";

import { Wrapper } from "@googlemaps/react-wrapper";

interface MapProps extends google.maps.MapOptions {
  sizeClass?: string;
}

export default function Map({
  children,
  sizeClass = "h-full",
  ...options
}: PropsWithChildren<MapProps>) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map>();

  useEffect(() => {
    if (mapRef.current && !map) {
      setMap(new window.google.maps.Map(mapRef.current, options));
    }
  }, [mapRef, map]);

  return (
    <>
      <div ref={mapRef} className={`text-gray-900 ${sizeClass}`} />
      {Children.map(children, (el) => {
        if (isValidElement<{ map: google.maps.Map }>(el)) {
          return cloneElement(el, { map });
        }
        return el;
      })}
    </>
  );
}

export function MapWrapper({ children }: PropsWithChildren) {
  return (
    <Wrapper apiKey={import.meta.env.GOOGLE_MAPS_API_KEY}>{children}</Wrapper>
  );
}
