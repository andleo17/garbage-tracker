import { useEffect, useState } from "react";

function useLocation() {
  const [location, setLocation] = useState<GeolocationCoordinates>();

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setLocation(coords);
    });
  }, []);

  return location;
}

export default useLocation;
