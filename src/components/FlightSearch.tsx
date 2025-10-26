import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Autocomplete,
  InputAdornment,
  Paper,
  CircularProgress,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  FlightTakeoff,
  FlightLand,
  Person,
  SwapHoriz,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import type { FlightSearchParams, Airport } from "../types/index";
import { DatePicker } from "@mui/x-date-pickers";

interface FlightSearchProps {
  onSearch: (searchParams: FlightSearchParams) => void;
  isLoading: boolean;
}

const FlightSearch: React.FC<FlightSearchProps> = ({ onSearch, isLoading }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [searchParams, setSearchParams] = useState<FlightSearchParams>({
    origin: null,
    destination: null,
    date: new Date().toISOString().split("T")[0],
    passengers: 1,
  });
  const [isRoundTrip, setIsRoundTrip] = useState(false);

  const mockAirports: Airport[] = [
    {
      skyId: "JFK",
      entityId: "95565058",
      presentation: {
        title: "New York John F. Kennedy",
        suggestionTitle: "New York John F. Kennedy (JFK)",
        subtitle: "United States",
      },
      navigation: {
        entityId: "95565058",
        entityType: "AIRPORT",
        localizedName: "New York John F. Kennedy",
        relevantFlightParams: {
          skyId: "JFK",
          entityId: "95565058",
          flightPlaceType: "AIRPORT",
          localizedName: "New York John F. Kennedy",
        },
      },
    },
    {
      skyId: "LAX",
      entityId: "95565060",
      presentation: {
        title: "Los Angeles International",
        suggestionTitle: "Los Angeles (LAX)",
        subtitle: "United States",
      },
      navigation: {
        entityId: "95565060",
        entityType: "AIRPORT",
        localizedName: "Los Angeles International",
        relevantFlightParams: {
          skyId: "LAX",
          entityId: "95565060",
          flightPlaceType: "AIRPORT",
          localizedName: "Los Angeles International",
        },
      },
    },
    {
      skyId: "ORD",
      entityId: "95565050",
      presentation: {
        title: "Chicago O'Hare",
        suggestionTitle: "Chicago O'Hare (ORD)",
        subtitle: "United States",
      },
      navigation: {
        entityId: "95565050",
        entityType: "AIRPORT",
        localizedName: "Chicago O'Hare",
        relevantFlightParams: {
          skyId: "ORD",
          entityId: "95565050",
          flightPlaceType: "AIRPORT",
          localizedName: "Chicago O'Hare",
        },
      },
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchParams.origin && searchParams.destination && searchParams.date) {
      onSearch(searchParams);
    }
  };

  const swapLocations = () => {
    setSearchParams((prev) => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
  };

  const handleInputChange = (
    field: keyof FlightSearchParams,
    value: string | number
  ) => {
    setSearchParams((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Box component="form" onSubmit={handleSearch} sx={{ width: "100%" }}>
      {/* Trip Type Toggle */}
      <Box sx={{ mb: 3 }}>
        <Box display="flex" gap={1} flexDirection={isMobile ? "column" : "row"}>
          {["One-way", "Round-trip"].map((type) => (
            <Paper
              key={type}
              component={motion.div}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              sx={{
                px: isMobile ? 2 : 3,
                py: isMobile ? 1.5 : 1,
                cursor: "pointer",
                backgroundColor:
                  (type === "One-way" && !isRoundTrip) ||
                  (type === "Round-trip" && isRoundTrip)
                    ? "primary.main"
                    : "transparent",
                color:
                  (type === "One-way" && !isRoundTrip) ||
                  (type === "Round-trip" && isRoundTrip)
                    ? "white"
                    : "text.primary",
                fontWeight: 500,
                borderRadius: 2,
                transition: "all 0.2s",
                flex: isMobile ? 0 : 1,
                textAlign: "center",
                fontSize: isMobile ? "0.9rem" : "1rem",
              }}
              onClick={() => setIsRoundTrip(type === "Round-trip")}
            >
              {type}
            </Paper>
          ))}
        </Box>
      </Box>

      {/* Search Fields Container */}
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: 2,
          alignItems: isMobile ? "stretch" : "flex-end",
          mb: 2,
        }}
      >
        {/* Left Section - Origin & Destination */}
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: 2,
            flex: 1,
            alignItems: isMobile ? "stretch" : "flex-end",
          }}
        >
          {/* Origin */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Autocomplete
              options={mockAirports}
              getOptionLabel={(option) => option.presentation.suggestionTitle}
              value={searchParams.origin}
              onChange={(_, newValue) =>
                setSearchParams((prev) => ({ ...prev, origin: newValue }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="From"
                  required
                  fullWidth
                  size={isMobile ? "small" : "medium"}
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <InputAdornment position="start">
                        <FlightTakeoff
                          color="primary"
                          fontSize={isMobile ? "small" : "medium"}
                        />
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />
          </Box>

          {/* Swap Button */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: isMobile ? "center" : "flex-end",
              mb: isMobile ? 0 : 1,
              height: isMobile ? "auto" : "56px",
              py: isMobile ? 1 : 0,
            }}
          >
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
            >
              <IconButton
                onClick={swapLocations}
                sx={{
                  border: 1,
                  borderColor: "divider",
                  backgroundColor: "white",
                  transform: isMobile ? "rotate(90deg)" : "none",
                }}
              >
                <SwapHoriz />
              </IconButton>
            </motion.div>
          </Box>

          {/* Destination */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Autocomplete
              options={mockAirports}
              getOptionLabel={(option) => option.presentation.suggestionTitle}
              value={searchParams.destination}
              onChange={(_, newValue) =>
                setSearchParams((prev) => ({ ...prev, destination: newValue }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="To"
                  required
                  fullWidth
                  size={isMobile ? "small" : "medium"}
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <InputAdornment position="start">
                        <FlightLand
                          color="primary"
                          fontSize={isMobile ? "small" : "medium"}
                        />
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />
          </Box>
        </Box>

        {/* Right Section - Dates & Passengers */}
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: 2,
            flex: 1,
            alignItems: isMobile ? "stretch" : "flex-end",
          }}
        >
          {/* Departure Date */}
          <Box sx={{ flex: isMobile ? 1 : isRoundTrip ? 1 : 1.5, minWidth: 0 }}>
            <DatePicker
              label="Departure"
              value={new Date(searchParams.date)}
              onChange={(date) =>
                handleInputChange(
                  "date",
                  date?.toISOString().split("T")[0] || ""
                )
              }
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  size: isMobile ? "small" : "medium",
                },
              }}
            />
          </Box>

          {/* Return Date - Conditionally Rendered */}
          <AnimatePresence>
            {isRoundTrip && (
              <Box sx={{ flex: isMobile ? 1 : 1, minWidth: 0 }}>
                <DatePicker
                  label="Return"
                  value={
                    searchParams.returnDate
                      ? new Date(searchParams.returnDate)
                      : null
                  }
                  onChange={(date) =>
                    handleInputChange(
                      "returnDate",
                      date?.toISOString().split("T")[0] || ""
                    )
                  }
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      size: isMobile ? "small" : "medium",
                    },
                  }}
                />
              </Box>
            )}
          </AnimatePresence>

          {/* Passengers */}
          <Box sx={{ flex: isMobile ? 1 : isRoundTrip ? 1 : 1.5, minWidth: 0 }}>
            <TextField
              fullWidth
              type="number"
              label="Passengers"
              value={searchParams.passengers}
              onChange={(e) =>
                setSearchParams((prev) => ({
                  ...prev,
                  passengers: parseInt(e.target.value) || 1,
                }))
              }
              size={isMobile ? "small" : "medium"}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person
                      color="primary"
                      fontSize={isMobile ? "small" : "medium"}
                    />
                  </InputAdornment>
                ),
                inputProps: { min: 1, max: 9 },
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* Search Button */}
      <Box>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size={isMobile ? "medium" : "large"}
            disabled={
              isLoading || !searchParams.origin || !searchParams.destination
            }
            sx={{
              py: isMobile ? 1.5 : 2,
              borderRadius: 2,
              fontSize: isMobile ? "1rem" : "1.1rem",
              fontWeight: "bold",
              height: isMobile ? "48px" : "56px",
              mt: 1,
            }}
          >
            {isLoading ? (
              <CircularProgress size={isMobile ? 20 : 24} color="inherit" />
            ) : (
              "Search Flights"
            )}
          </Button>
        </motion.div>
      </Box>
    </Box>
  );
};

export default FlightSearch;
