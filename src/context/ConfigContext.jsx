import React, { createContext, useContext, useState, useMemo } from "react";

// Create the context
const ConfigContext = createContext();

// Hook to access the context easily
export const useConfig = () => {
    return useContext(ConfigContext);
};

// Provider component
export const ConfigProvider = ({ children }) => {
    const [selection, setSelection] = useState({
        dress: null,
        videographer: null,
        photographer: null,
        organizer: null,
    });

    // Updating a single option
    const setItem = (type, item) => {
        setSelection((prev) => ({
            ...prev,
            [type]: item,
        }));
    };

    // Auto-calculate total
    const totalPrice = useMemo(() => {
        return (
            (selection.dress?.price || 0) +
            (selection.videographer?.price || 0) +
            (selection.photographer?.price || 0) +
            (selection.organizer?.price || 0)
        );
    }, [selection]);

    // Reset all choices
    const reset = () => {
        setSelection({
            dress: null,
            videographer: null,
            photographer: null,
            organizer: null,
        });
    };

    return (
        <ConfigContext.Provider
            value={{
                selection,
                setItem,
                totalPrice,
                reset,
            }}
        >
            {children}
        </ConfigContext.Provider>
    );
};
