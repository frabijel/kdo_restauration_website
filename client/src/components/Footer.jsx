import { Box, Container, Typography, Link, Stack } from "@mui/material";

export const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: "primary.main",
                color: "primary.contrastText",
                py: 4,
                mt: "auto",
            }}
        >
            <Container maxWidth="xl">
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "center", sm: "center" }}
                    spacing={2}
                >
                    <Typography variant="body2">
                        © {new Date().getFullYear()} Katrin Diesing-Otto
                    </Typography>

                    <Stack direction="row" spacing={3}>
                        <Link
                            href="/impressum"
                            color="inherit"
                            underline="hover"
                        >
                            Impressum
                        </Link>

                        <Link
                            href="/datenschutz"
                            color="inherit"
                            underline="hover"
                        >
                            Datenschutz
                        </Link>
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
};
