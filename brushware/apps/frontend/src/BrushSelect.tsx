import React, { useState } from "react";
import styles from "./BrushSelect.module.css";
import axios from "axios"; // Import Axios for making HTTP requests

// Select options for brush types

const brushOptions = [
  {
    id: "tube-brush",
    name: "Tube Brush",
    imageSrc: "./images/tubeBrush.png",
  },
  {
    id: "strip-brush",
    name: "Strip Brush",
    imageSrc: "./images/stripBrush2.jpeg",
  },
  {
    id: "roller-brush",
    name: "Roller Brush",
    imageSrc: "./images/rollerBrush.jpeg",
  },
  {
    id: "plastic-core-roller-brush",
    name: "Plastic Core Roller Brush",
    imageSrc: "./images/plasticCoreRollerBrush.jpeg",
  },
  {
    id: "metal-backed-strip-brush",
    name: "Metal Backed Strip Brush",
    imageSrc: "/images/stripBrush.png",
  },
];

interface BrushOptionProps {
  id: string;
  name: string;
  imageSrc: string;
  onSelect: (name: string, id: string) => void;
  isSelected: boolean;
}

function BrushOption({
  id,
  name,
  imageSrc,
  onSelect,
  isSelected,
}: BrushOptionProps) {
  const handleOptionClick = () => {
    onSelect(name, id);
  };

  return (
    <div
      className={`${styles.optionContainer} ${
        isSelected ? styles.selected : ""
      }`}
      onClick={handleOptionClick}
    >
      <div className={styles.imageContainer}>
        <img src={imageSrc} alt={`${name} brush`} className={styles.image} />
      </div>
      <div className={styles.optionName}>{name}</div>
    </div>
  );
}

interface BrushSelectProps {
  selectedBrush: string;
  onSelect: (brushType: string) => void;
}

function BrushSelect(props: BrushSelectProps) {
  const [selectedBrush, setSelectedBrush] = useState<string>("");
  const [selectedBrushID, setSelectedBrushID] = useState<string>("");

  const handleOptionSelect = (name: string, id: string) => {
    setSelectedBrush(name);
    setSelectedBrushID(id);

    // Make an HTTP request to the corresponding backend route
    axios
      .get(`/brushes/${id}`)
      .then((response) => {
        console.log(`Received data for ${name}:`, response.data);
        // You can handle the received data here
      })
      .catch((error) => {
        console.error(`Error fetching data for ${name}:`, error);
      });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Select a Brush Type</h1>
      <div className={styles.optionList}>
        {brushOptions.map((option) => (
          <BrushOption
            key={option.id}
            id={option.id}
            name={option.name}
            imageSrc={option.imageSrc}
            onSelect={handleOptionSelect}
            isSelected={selectedBrush === option.name}
          />
        ))}
      </div>
    </div>
  );
}

export default BrushSelect;
