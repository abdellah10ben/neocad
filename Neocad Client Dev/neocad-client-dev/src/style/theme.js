import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#15117F",
        },
        secondary: {
            main: "#19FAF4",
        },
        severity: {
            weak: "#85FF24",
            low: "#DCDB15",
            mid: "#FFC124",
            severe: "#E87515",
            critical: "#DB2104",
        },
        tag: {
            one: "#0BE39F",
            two: "#0BB1E3",
            three: "#0B4B8C",
            four: "#5C58CC",
            five: "#0C0A4D",
            six: "#317A78",
            seven: "#201BCC",
            eight: "#434095",
        },
        text: {
            main: "#fff",
            light: "#727075",
        },
        enhancedContainer: {
            main: "rgb(230, 232, 232, 0.5)",
            light: "#FFFFFF",
        },
        background: {
            main: "#F5F5F5",
        },
        borderRadius: {
            container: "10px",
        },
        boxShadow: {
            main: "rgba(9, 30, 66, 0.25) 0px 4px 8px -2px, rgba(9, 30, 66, 0.08) 0px 0px 0px 1px;",
        },
        border: {
            main: "#EDEDED",
        },
        green: "#6DE30B",
        red: "#FB0D20",
        orange: "#FFAE00",
    },
    typography: {
        fontFamily: "Lato",
        fontWeightLight: 300,
        fontWeightMedium: 700,
        fontWeightBold: 900,
    },
});

export default theme;
