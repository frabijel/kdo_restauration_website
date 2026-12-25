import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import {
    referenzObjekte,
    restaurationProjects,
} from "../data/restaurationProjects.js";

export const Restaurations = () => {
    return (
        <>
            <h1>Restaurierungsarbeiten</h1>
            {restaurationProjects.map((project, index) => (
                <Card
                    key={index}
                    sx={{ maxWidth: 345, mt: "10px", ml: "10px" }}
                >
                    <CardMedia
                        sx={{ height: 140 }}
                        image={project.media[0].source}
                        title={project.title}
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {project.title}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: "text.primary" }}
                        >
                            {project.description}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button size="small">Details</Button>
                    </CardActions>
                </Card>
            ))}
            <h1>Referenzobjekte</h1>
            {referenzObjekte.map((project, index) => (
                <Card
                    key={index}
                    sx={{ maxWidth: 345, mt: "10px", ml: "10px" }}
                >
                    <CardMedia
                        sx={{ height: 140 }}
                        image={project.media[0].source}
                        title={project.title}
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {project.title}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: "text.primary" }}
                        >
                            {project.description}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button size="small">Details</Button>
                    </CardActions>
                </Card>
            ))}
        </>
    );
};
