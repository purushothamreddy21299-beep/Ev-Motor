import '@google/model-viewer';
import { useRef, useState } from 'react';
import './Scooter3DViewer.css';

function Scooter3DViewer() {
  const modelRef = useRef(null);
  const originalLightColor = useRef(null);
  const [annotationsOn, setAnnotationsOn] = useState(false);
  const [headlightOn, setHeadlightOn] = useState(false);
  const [message, setMessage] = useState('');

  function changeBodyColor(color) {
    const model = modelRef.current?.model;

    if (!model) {
      setMessage('Wait for the 3D model to load.');
      return;
    }

    const paint = model.materials.find((material) =>
      /paint|body|tank|fairing|shell/i.test(material.name)
    );

    if (!paint) {
      setMessage('The model needs a separate paint material for color changes.');
      return;
    }

    paint.pbrMetallicRoughness.setBaseColorFactor(color);
    setMessage('');
  }

  function toggleHeadlight() {
    const model = modelRef.current?.model;
    const lamp = model?.materials.find((material) =>
      /headlight|headlamp|lamp/i.test(material.name)
    );

    if (!lamp) {
      setMessage('The model needs a separate headlight material for this control.');
      return;
    }

    if (!originalLightColor.current) {
      originalLightColor.current = Array.from(lamp.emissiveFactor);
    }

    if (headlightOn) {
      lamp.setEmissiveFactor(originalLightColor.current);
    } else {
      lamp.setEmissiveFactor('#fff2b3');
    }

    setHeadlightOn(!headlightOn);
    setMessage('');
  }

  return (
    <section className="scooter-configurator">
      <div className="scooter-configurator-heading">
        <div>
          <p className="scooter-eyebrow">EXPLORE THE SCOOTER</p>
          <h2>Rotate. Inspect. Configure.</h2>
        </div>
        <span>DRAG TO ROTATE 360°</span>
      </div>

      <div className="scooter-configurator-layout">
        <model-viewer
          ref={modelRef}
          className="scooter-model"
          src="/models/scooter.glb"
          alt="Interactive 3D electric scooter"
          camera-controls
          auto-rotate
          rotation-per-second="18deg"
          camera-orbit="0deg 70deg 3m"
          shadow-intensity="1"
          exposure="1"
          touch-action="pan-y"
        >
          {annotationsOn && (
            <>
              {/* Adjust these positions to match the scooter model. */}
              <button
                slot="hotspot-headlight"
                className="model-hotspot"
                data-position="0m 0.7m 0.5m"
                data-normal="0m 0m 1m"
              >
                Headlight
              </button>

              <button
                slot="hotspot-battery"
                className="model-hotspot"
                data-position="0m 0.45m 0m"
                data-normal="0m 1m 0m"
              >
                Battery
              </button>

              <button
                slot="hotspot-wheel"
                className="model-hotspot"
                data-position="0m 0.1m 0.5m"
                data-normal="0m 0m 1m"
              >
                Wheel
              </button>
            </>
          )}
        </model-viewer>

        <aside className="scooter-controls">
          <h3>Customize</h3>

          <p>Body color</p>
          <div className="scooter-color-options">
            <button aria-label="Green" onClick={() => changeBodyColor('#176b56')} />
            <button aria-label="Red" onClick={() => changeBodyColor('#b52e32')} />
            <button aria-label="Black" onClick={() => changeBodyColor('#202321')} />
          </div>

          <button className="scooter-control-button" onClick={toggleHeadlight}>
            Headlight <span>{headlightOn ? 'ON' : 'OFF'}</span>
          </button>

          <button
            className="scooter-control-button"
            aria-pressed={annotationsOn}
            onClick={() => setAnnotationsOn(!annotationsOn)}
          >
            Part annotations <span>{annotationsOn ? 'ON' : 'OFF'}</span>
          </button>

          <p className="scooter-control-note">
            Color and headlight controls need matching materials in the 3D model.
          </p>

          {message && <p className="scooter-message">{message}</p>}
        </aside>
      </div>
    </section>
  );
}

export default Scooter3DViewer;