import { useEffect, useState } from "react";

export interface MarkerOptions extends google.maps.MarkerOptions {
  displayHTML?: string;
}

const Marker: React.FC<MarkerOptions> = (options) => {
  const [marker, setMarker] = useState<google.maps.Marker>();
  const [infoWindow, setInfoWindow] = useState<google.maps.InfoWindow>();

  useEffect(() => {
    const newMarker = new google.maps.Marker(options);

    let listener: google.maps.MapsEventListener;

    if (options.displayHTML) {
      const newInfowindow = new google.maps.InfoWindow({
        content: options.displayHTML,
      });

      listener = newMarker?.addListener("click", () =>
        newInfowindow?.open({ anchor: marker, map: options.map })
      );

      setInfoWindow(newInfowindow);
    }

    setMarker(newMarker);

    return () => {
      marker?.setMap(null);
      if (options.displayHTML) {
        infoWindow?.close();
        google.maps.event.removeListener(listener);
      }
    };
  }, []);

  useEffect(() => {
    marker?.setOptions(options);

    if (options.displayHTML) {
      infoWindow?.setOptions({ content: options.displayHTML });
    }
  }, [options]);

  return null;
};

export default Marker;
