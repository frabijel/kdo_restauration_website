import { createTheme } from "@mui/material/styles";

import palette from "./palette.js";
import typography from "./typography.js";
import components from "./components.js";

const createAppTheme = (mode) => {
    return createTheme({
        palette: {
            mode,
            ...palette[mode],
        },

        typography,

        components,

        breakpoints: {
            values: {
                mobile: 0,
                phone: 600,
                tablet: 768,
                laptop: 922,
                desktop: 1200,
                wide: 1536,
                ultrawide: 1920,
            },
        },

        shape: {
            borderRadius: 8,
        },
    });
};

export default createAppTheme;
