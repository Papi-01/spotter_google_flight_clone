/* eslint-disable @typescript-eslint/no-explicit-any */
const RAPIDAPI_KEY = "your-rapidapi-key-here";
const RAPIDAPI_HOST = "sky-scrapper.p.rapidapi.com";

export const searchFlights = async (searchParams: any) => {
  const options = {
    method: "GET",
    headers: {
      "X-RapidAPI-Key": RAPIDAPI_KEY,
      "X-RapidAPI-Host": RAPIDAPI_HOST,
    },
  };

  try {
    // Construct URL based on Sky Scrapper API documentation
    const url =
      `https://${RAPIDAPI_HOST}/api/v1/flights/searchFlights?` +
      `origin=${searchParams.origin}&` +
      `destination=${searchParams.destination}&` +
      `date=${searchParams.departureDate}&` +
      `adults=${searchParams.passengers}`;

    const response = await fetch(url, options);
    const data = await response.json();

    // Transform API response to match our Flight interface
    return transformApiResponse(data);
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

const transformApiResponse = (apiData: any) => {
  // Transform the Sky Scrapper API response to match our Flight interface
  // This will depend on the actual API response structure
  return (
    apiData.data?.itineraries?.map((itinerary: any, index: number) => ({
      id: itinerary.id || `flight-${index}`,
      airline:
        itinerary.legs?.[0]?.carriers?.marketing?.[0]?.name ||
        "Unknown Airline",
      flightNumber:
        itinerary.legs?.[0]?.carriers?.marketing?.[0]?.code || "N/A",
      departure: {
        airport: itinerary.legs?.[0]?.origin?.displayCode || "",
        time: itinerary.legs?.[0]?.departure || "",
        city: itinerary.legs?.[0]?.origin?.city || "",
      },
      arrival: {
        airport: itinerary.legs?.[0]?.destination?.displayCode || "",
        time: itinerary.legs?.[0]?.arrival || "",
        city: itinerary.legs?.[0]?.destination?.city || "",
      },
      duration: itinerary.legs?.[0]?.durationInMinutes
        ? `${Math.floor(itinerary.legs[0].durationInMinutes / 60)}h ${
            itinerary.legs[0].durationInMinutes % 60
          }m`
        : "N/A",
      price: itinerary.price?.raw || 0,
      currency: itinerary.price?.currency || "USD",
      aircraft: "Boeing 737", // This might come from the API
      seatsAvailable: Math.floor(Math.random() * 50) + 1, // Mock data
    })) || []
  );
};
