import { useEffect, useState } from "react";

export interface MarkerOptions extends google.maps.MarkerOptions {
  displayHTML?: string;
}

const Marker: React.FC<MarkerOptions> = (options) => {
  const [marker, setMarker] = useState<google.maps.Marker>();
  const [infoWindow, setInfoWindow] = useState<google.maps.InfoWindow>();

  useEffect(() => {
    if (!marker) setMarker(new google.maps.Marker());
    if (!infoWindow) setInfoWindow(new google.maps.InfoWindow());

    return () => {
      marker?.setMap(null);
      infoWindow?.close();
    };
  });

  useEffect(() => {
    marker?.setOptions(options);

    infoWindow?.setOptions({ content: options.displayHTML });

    marker?.addListener("click", () => {
      infoWindow?.open({ anchor: marker, map: options.map });
    });
  }, [marker, infoWindow, options]);

  return null;
};

export default Marker;
