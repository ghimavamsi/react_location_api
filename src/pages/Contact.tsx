import { useEffect, useState } from "react";

interface LocationData {
  lat: number;
  lon: number;
}

// interface NominatimResponse {
//   display_name: string;
//   address: {
//     house_number?: string;
//     road?: string;
//     suburb?: string;
//     neighbourhood?: string;
//     city?: string;
//     state?: string;
//     postcode?: string;
//     country?: string;
//   };
// }

const Contact = () => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [address, setAddress] = useState<string>("");
  const [error, setError] = useState<string>("");

  // Live location
  useEffect(() => {
    const watcher = navigator.geolocation.watchPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      (err) => setError(err.message),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  // Reverse geocode
  useEffect(() => {
    if (!location) return;

    const fetchAddress = async () => {
      const res = await fetch(
        `/api/reverse?lat=${location.lat}&lon=${location.lon}`
      );

      const data = await res.json();
      setAddress(data.display_name);
    };


    fetchAddress();
  }, [location]);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>Live Location + Full Address</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {location ? (
        <>
          <p><strong>Lat:</strong> {location.lat}</p>
          <p><strong>Lon:</strong> {location.lon}</p>

          <h3>Address</h3>
          <p>{address || "Finding address..."}</p>
        </>
      ) : (
        <p>Getting location...</p>
      )}
    </div>
  );
};

export default Contact;
