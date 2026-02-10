import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FormActionType, useFormContext } from "./contexts/BrushFormContext";
import Select from "./components/Select";


function FormPage() {
  const [brushType, setBrushType] = useState("");
  const [brushPurpose, setBrushPurpose] = useState("Industrial");
  const [quantity, setQuantity] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();

  const [selectedBrush, setSelectedBrush] = useState<string | undefined>(undefined)
  const [selectedBrushID, setSelectedBrushID] = useState<string | undefined>(undefined)
  const {state, dispatch} = useFormContext()

// Instead of using an object, just use a string to represent the current selection
  const [newOrReplacement, setNewOrReplacement] = useState('new'); // default to 'new'

  const options = [
    { label: "Industrial, Contracting and Trade", value: "Industrial" },
    { label: "Cleaning and Hygeine", value: "Cleaning" },
    { label: "General Brushware", value: "General" }
  ];
  // Set the selected brush type from the query parameter
  useEffect(() => {
    
    if (location.state?.selectedBrush) {
      setSelectedBrush(location.state.selectedBrush)
    }
    if (location.state?.selectedBrush) {
      setSelectedBrushID(location.state.selectedBrushID)
    }
  }, [location.state]);

  // Use useEffect to reset the formSubmitted state after a timeout
  useEffect(() => {
    if (formSubmitted) {
      const timeoutId = setTimeout(() => {
        setFormSubmitted(false);
      }, 3000); // Reset after 3 seconds
      return () => clearTimeout(timeoutId);
    }
  }, [formSubmitted]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    dispatch({type: FormActionType.UPDATE,payload: {purpose: brushPurpose, quantity: parseInt(quantity)}})

    // Set formSubmitted to true to trigger feedback
    setFormSubmitted(true);

    if (selectedBrushID) {
      navigate(`/form-${selectedBrushID}`, {state: {selectedBrush}});
    } else {
      console.warn("No selected brush ID found");
      navigate("/brushselect")
    }
  };

  return (
  <>
    <div className="">
    <div className="max-w-sm w-full mx-auto mt-20">
    <h2 className="text-2xl font-bold text-primary text-center">General Job Details</h2>
    <br></br>
    {selectedBrush ? (
    <label className={"selectedBrush"}>
      Selected Brush Type: {selectedBrush}
    </label>
    
  ) : (
    <label className={"selectedBrush"}>No brush type selected.</label>
  )}
<br></br>
<form onSubmit={handleSubmit}>
<div className="flex flex-col gap-4 ">

    <div>
      <Select
        selectProp={{
          placeholder: "Select a purpose...",
          value: brushPurpose,
          onChange: (e) => setBrushPurpose(e.target.value),
        }}
        label="Brush application/purpose"
        options={options}
      />
    <label className="label">Quantity Needed</label>
      <input
        type="number"
        id="quantity"
        className="input input-bordered w-full"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        required
        placeholder="Number"
        min="1" 
        max="99"
      />
    </div>
    <div>
    <label className="label">Are you replacing existing brushes or is this new?</label>
      
    </div>
    <div className="form-control">
      
    <label className="label cursor-pointer">
      <span className="label-text">New</span> 
      <input type="checkbox" checked={newOrReplacement === 'new'} onChange={() => setNewOrReplacement('new')} className="checkbox"></input>
      </label>
      <label className="label cursor-pointer">
      <span className="label-text">Replacement</span> 
      <input type="checkbox" checked={newOrReplacement === 'replacement'} onChange={() => setNewOrReplacement('replacement')} className="checkbox"></input>
      
      </label>
    </div>
    <div className="flex justify-center mt-5">
      <button className="btn btn-primary mt-5 btn-md" type="submit">
        {formSubmitted ? "Submitted!" : "Continue"}
      </button>
    </div>

    </div>

    </form>

    </div>
      
    </div>



  </>
  );
}

export default FormPage;
