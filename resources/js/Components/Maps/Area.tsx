import { FC, useEffect, useState } from "react";

const Area: FC<google.maps.PolygonOptions> = (options) => {
  const [area, setArea] = useState<google.maps.Polygon>();

  useEffect(() => {
    if (!area) {
      setArea(new google.maps.Polygon());
    }

    return () => {
      if (area) {
        area.setMap(null);
      }
    };
  });

  useEffect(() => {
    if (area && options.paths) {
      area.setOptions(options);
    }
  }, [area, options]);

  return null;
};

export default Area;
