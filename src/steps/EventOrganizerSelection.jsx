import React from "react";
import { Grid } from "@mui/material";
import SectionHeader from "../components/SectionHeader";
import OptionCard from "../components/OptionCard";

const EventOrganizerSelection = ({ options, selected, onSelect }) => {
    return (
        <>
            <SectionHeader
                title="Choose Your Event Organizer"
                subtitle="Ensure your event runs smoothly and professionally."
            />

            <Grid container spacing={2}>
                {options.map((item) => (
                    <Grid item xs={12} sm={6} md={4} key={item.id}>
                        <OptionCard
                            title={item.name}
                            description={item.description}
                            price={item.price}
                            selected={selected?.id === item.id}
                            onClick={() => onSelect(item)}
                        />
                    </Grid>
                ))}
            </Grid>
        </>
    );
};

export default React.memo(EventOrganizerSelection);