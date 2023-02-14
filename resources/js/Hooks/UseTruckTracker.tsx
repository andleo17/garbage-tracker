import { useEffect, useState } from "react";

function useTruckTracker() {
  const [currentZone, setCurrentZone] = useState<any>();

  useEffect(() => {
    // let unsubscribe: Function;
    // if (currentZone) {
    // 	unsubscribe = subscribeGraphQL(
    // 		`
    // 		subscription UpdateTruckPosition($zoneId: String!) {
    // 			truckPosition(zoneId: $zoneId) {
    // 				id
    // 				licensePlate
    // 				location
    // 			}
    // 		}
    // 	`,
    // 		{ zoneId: currentZone.id },
    // 		(data: any) => updateTruck(data.truckPosition)
    // 	);
    // }
    // return () => {
    // 	if (currentZone) unsubscribe();
    // };
  }, [currentZone]);

  return currentZone;
}

export default useTruckTracker;
