import React, { useState } from "react";
import { Box, Button } from "@mui/material";

import { useConfig } from "./context/ConfigContext";

// Steps
import DressSelection from "./steps/DressSelection";
import VideographerSelection from "./steps/VideographerSelection";
import PhotographerSelection from "./steps/PhotographerSelection";
import EventOrganizerSelection from "./steps/EventOrganizerSelection";
import SummaryPage from "./steps/SummaryPage";   // <-- ADDED

// Data
import {
  dresses,
  videographers,
  photographers,
  organizers,
} from "./data/options";

import { AnimatePresence, motion } from "framer-motion";

// Breadcrumb
import BreadcrumbNav from "./components/BreadcrumbNav";

const App = () => {
  const { selection, setItem } = useConfig();

  const [step, setStep] = useState(0);

  // ALL STEPS INCLUDING SUMMARY
  const steps = [
    {
      component: (
        <DressSelection
          options={dresses}
          selected={selection.dress}
          onSelect={(item) => setItem("dress", item)}
        />
      ),
      label: "Dress",
    },
    {
      component: (
        <VideographerSelection
          options={videographers}
          selected={selection.videographer}
          onSelect={(item) => setItem("videographer", item)}
        />
      ),
      label: "Videographer",
    },
    {
      component: (
        <PhotographerSelection
          options={photographers}
          selected={selection.photographer}
          onSelect={(item) => setItem("photographer", item)}
        />
      ),
      label: "Photographer",
    },
    {
      component: (
        <EventOrganizerSelection
          options={organizers}
          selected={selection.organizer}
          onSelect={(item) => setItem("organizer", item)}
        />
      ),
      label: "Event Organizer",
    },
    {
      component: <SummaryPage selection={selection} />,
      label: "Summary",
    }
  ];

  const isLastStep = step === steps.length - 1;

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        p: { xs: 2, md: 4 },
        boxSizing: "border-box",
      }}
    >
      {/* TOP RIGHT BUTTONS */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mb: 2,
        }}
      >
        <Button
          variant="outlined"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
          sx={{ py: 1.2 }}
        >
          Back
        </Button>

        <Button
          variant="contained"
          disabled={
            (step === 0 && !selection.dress) ||
            (step === 1 && !selection.videographer) ||
            (step === 2 && !selection.photographer) ||
            (step === 3 && !selection.organizer)
          }
          onClick={() => {
            if (!isLastStep) setStep(step + 1);
            else alert("Completed! 🎉");
          }}
          sx={{ py: 1.2 }}
        >
          {isLastStep ? "Finish" : "Next"}
        </Button>
      </Box>

      {/* BREADCRUMB */}
      <BreadcrumbNav steps={steps} current={step} />

      {/* STEP TRANSITION AREA */}
      <Box sx={{ width: "100%", minHeight: "65vh" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{ width: "100%" }}
          >
            {steps[step].component}
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
};

export default App;
