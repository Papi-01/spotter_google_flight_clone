import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  FlightTakeoff,
  FlightLand,
  Schedule,
  AttachMoney,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import type { FlightItinerary } from "../types/index";

interface FlightResultsProps {
  results: FlightItinerary[];
  isLoading: boolean;
}

const FlightResults: React.FC<FlightResultsProps> = ({
  results,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (results.length === 0) {
    return (
      <Alert severity="info" sx={{ borderRadius: 2 }}>
        No flights found. Try adjusting your search criteria.
      </Alert>
    );
  }

  const formatTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Available Flights ({results.length})
      </Typography>

      <AnimatePresence>
        {results.map((flight, index) => (
          <motion.div
            key={flight.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              sx={{
                mb: 2,
                borderRadius: 3,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: 4,
                },
              }}
              component={motion.div}
              whileHover={{ scale: 1.01 }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 3,
                    alignItems: "center",
                  }}
                >
                  {/* Price */}
                  <Box
                    sx={{
                      width: { xs: "100%", md: "20%" },
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      justifyContent: { xs: "center", md: "flex-start" },
                    }}
                  >
                    <AttachMoney color="success" />
                    <Typography
                      variant="h4"
                      color="success.main"
                      fontWeight="bold"
                    >
                      {flight.price.amount}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {flight.price.currency}
                    </Typography>
                  </Box>

                  {/* Flight Details */}
                  <Box
                    sx={{
                      width: { xs: "100%", md: "60%" },
                      flex: 1,
                    }}
                  >
                    {flight.legs.map((leg, legIndex) => (
                      <Box key={legIndex} mb={legIndex > 0 ? 2 : 0}>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            gap: 2,
                            alignItems: "center",
                            textAlign: { xs: "center", sm: "left" },
                          }}
                        >
                          {/* Origin */}
                          <Box
                            sx={{
                              width: { xs: "100%", sm: "25%" },
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              justifyContent: {
                                xs: "center",
                                sm: "flex-start",
                              },
                            }}
                          >
                            <FlightTakeoff color="primary" />
                            <Box>
                              <Typography variant="h6" fontWeight="bold">
                                {formatTime(leg.departure)}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {leg.origin.name}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {leg.origin.city}
                              </Typography>
                            </Box>
                          </Box>

                          {/* Duration */}
                          <Box
                            sx={{
                              width: { xs: "100%", sm: "33%" },
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                            }}
                          >
                            <Box display="flex" alignItems="center" gap={1}>
                              <Schedule color="action" />
                              <Typography variant="body2">
                                {formatDuration(leg.duration)}
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                height: 2,
                                bgcolor: "grey.300",
                                width: "100%",
                                mt: 1,
                                position: "relative",
                                "&::before": {
                                  content: '" "',
                                  position: "absolute",
                                  right: 0,
                                  top: -3,
                                  width: 8,
                                  height: 8,
                                  border: "2px solid",
                                  borderColor: "grey.400",
                                  borderLeft: "none",
                                  borderBottom: "none",
                                  transform: "rotate(45deg)",
                                },
                              }}
                            />
                          </Box>

                          {/* Destination */}
                          <Box
                            sx={{
                              width: { xs: "100%", sm: "25%" },
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              justifyContent: {
                                xs: "center",
                                sm: "flex-start",
                              },
                            }}
                          >
                            <FlightLand color="primary" />
                            <Box>
                              <Typography variant="h6" fontWeight="bold">
                                {formatTime(leg.arrival)}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {leg.destination.name}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {leg.destination.city}
                              </Typography>
                            </Box>
                          </Box>

                          {/* Airline */}
                          <Box
                            sx={{
                              width: { xs: "100%", sm: "17%" },
                              display: "flex",
                              justifyContent: { xs: "center", sm: "flex-end" },
                            }}
                          >
                            <Chip
                              label={leg.carriers[0].name}
                              variant="outlined"
                              size="small"
                            />
                          </Box>
                        </Box>
                      </Box>
                    ))}
                  </Box>

                  {/* Select Button */}
                  <Box
                    sx={{
                      width: { xs: "100%", md: "20%" },
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Box
                        sx={{
                          p: 1.5,
                          bgcolor: "primary.main",
                          color: "white",
                          textAlign: "center",
                          borderRadius: 2,
                          cursor: "pointer",
                          fontWeight: "bold",
                          width: "100%",
                          maxWidth: "120px",
                        }}
                      >
                        Select
                      </Box>
                    </motion.div>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </Box>
  );
};

export default FlightResults;
