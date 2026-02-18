import React, { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";
import '../App.css';

const LearnWebcam = () => {
    const webCamRef = useRef(null);
    const [imgSrc, setImgSrc] = useState(null);

    const Capture = useCallback(() => {
        const abc = webCamRef.current.getScreenshot();
        setImgSrc(abc);
    }, []);

    const ReTake = () => {
        setImgSrc(null);
    };

    return (
        <div className="App">
            <h1>WebCam</h1>
            <div className="camera-frame">
                {imgSrc
                    ? <img src={imgSrc} alt="webcam" className="camera-view" />
                    : <Webcam ref={webCamRef} className="camera-view" screenshotFormat="image/jpeg" />
                }
            </div>

            <div className="Buttons">
                {imgSrc
                    ? <button className="button" onClick={ReTake}>Retake Photo</button>
                    : <button className="button" onClick={Capture}>Take Photo</button>
                }
            </div>
        </div>
    );
};

export default LearnWebcam;
