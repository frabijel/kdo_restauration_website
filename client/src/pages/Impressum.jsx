import { ImpressumData } from "../components/Impressum/ImpressumData";
import "./styles/impressum.css";
const imageURL = "./public/title-images/1280px-Schreibkabinett.jpg";

export const Impressum = () => {
    return (
        <div className="impressum-container">
            <img src={imageURL} alt="" className="impressum-background" />

            <div className="impressum-text-container">
                <ImpressumData />
            </div>
        </div>
    );
};
