const components = {
    MuiButton: {
        styleOverrides: {
            root: {
                borderRadius: 8,
                textTransform: "none",
                fontWeight: 600,
            },
        },
        defaultProps: {
            disableElevation: true,
        },
    },

    MuiCard: {
        styleOverrides: {
            root: {
                borderRadius: 12,
            },
        },
    },

    MuiAppBar: {
        styleOverrides: {
            root: {
                boxShadow: "none",
            },
        },
    },
};

export default components;
