// App.tsx
import { useState } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Paper,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { motion, AnimatePresence } from "framer-motion";
import FlightSearch from "./components/FlightSearch";
import FlightResults from "./components/FlightResults";
import type { FlightItinerary } from "./types/index";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1a73e8",
    },
    secondary: {
      main: "#34a853",
    },
    background: {
      default: "#f8f9fa",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
});

function App() {
  const [searchResults, setSearchResults] = useState<FlightItinerary[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setHasSearched(true);

    // Mock data for demonstration
    const mockResults: FlightItinerary[] = [
      {
        id: "1",
        price: { amount: "245", currency: "USD" },
        legs: [
          {
            origin: { name: "JFK", city: "New York" },
            destination: { name: "LAX", city: "Los Angeles" },
            departure: "2024-01-15T08:00:00",
            arrival: "2024-01-15T11:00:00",
            duration: 300,
            carriers: [{ name: "Delta Airlines" }],
          },
        ],
      },
      {
        id: "2",
        price: { amount: "320", currency: "USD" },
        legs: [
          {
            origin: { name: "JFK", city: "New York" },
            destination: { name: "LAX", city: "Los Angeles" },
            departure: "2024-01-15T14:00:00",
            arrival: "2024-01-15T17:30:00",
            duration: 330,
            carriers: [{ name: "American Airlines" }],
          },
        ],
      },
      {
        id: "3",
        price: { amount: "189", currency: "USD" },
        legs: [
          {
            origin: { name: "JFK", city: "New York" },
            destination: { name: "LAX", city: "Los Angeles" },
            departure: "2024-01-15T06:00:00",
            arrival: "2024-01-15T10:15:00",
            duration: 375,
            carriers: [{ name: "JetBlue" }],
          },
        ],
      },
    ];

    setTimeout(() => {
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppBar
          position="static"
          elevation={0}
          sx={{ backgroundColor: "#1a73e8" }}
        >
          <Toolbar>
            <Typography
              variant="h5"
              component="div"
              sx={{ flexGrow: 1, fontWeight: 500, color: "white" }}
            >
              ✈️ SkyFinder
            </Typography>
          </Toolbar>
        </AppBar>

        <Container
          maxWidth="xl"
          sx={{ mt: 4, mb: 4, px: { xs: 2, sm: 3, md: 4 } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Paper
              elevation={2}
              sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4, borderRadius: 3 }}
            >
              <FlightSearch onSearch={handleSearch} isLoading={isSearching} />
            </Paper>
          </motion.div>

          <AnimatePresence>
            {hasSearched && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
              >
                <FlightResults
                  results={searchResults}
                  isLoading={isSearching}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </ThemeProvider>
    </LocalizationProvider>
  );
}

export default App;
