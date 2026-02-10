import { useFormContext } from "./contexts/BrushFormContext";
import React, { useState, useEffect } from "react";
import {  useNavigate } from "react-router-dom";
import Input from "./components/Input";
import Select from "./components/Select";
import Textarea from "./components/Textarea";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { omit } from "lodash";
import api from "./utils/api";
import { ICreateOrder } from "./types/order";
import { MetalBackedStripBrushCanvas } from "./3DModel/MetalBackedStripBrush";
import BrushFileSlider from "./components/BrushFileSlider";

// Metal Brush form page

const tranformStringToFloat = (val: string, ctx: z.RefinementCtx) => {
  const parsed = parseFloat(val);
  if (isNaN(parsed)) {
    ctx.addIssue({
      code: "custom",
      message: "Please enter a valid number",
    });
    return z.NEVER;
  } else {
    return parsed;
  }
};

const MetalBrushFormSchema = z.object({
  brushLength: z
    .string({ required_error: "Please enter brush length" })
    .transform(tranformStringToFloat),
  materialBackingWidth: z.string().transform(tranformStringToFloat),
  materialOverallHeight: z.string().transform(tranformStringToFloat),
  materialBristleTrim: z.string().transform(tranformStringToFloat),
  materialColour: z.string(),
  materialDiameter: z.string().transform(tranformStringToFloat),
  materialType: z.string(),
  materialHolder: z.string(),
  comment: z.string().optional(),
});

type MetalBrushFormType = z.infer<typeof MetalBrushFormSchema>;

function MetalBrushForm() {
  const colours = [
    { label: "Don't mind", value: "dontMind" },
    { label: "Don't know", value: "dontKnow" },
    { label: "Black", value: "black" },
    { label: "White", value: "white" },
    { label: "Grey", value: "grey" },
    { label: "Red", value: "red" },
    { label: "Blue", value: "blue" },
    { label: "Green", value: "green" },
    { label: "Yellow", value: "yellow" },
    { label: "Purple", value: "purple" },
    { label: "Pink", value: "pink" },
    { label: "Violet", value: "violet" },
  ];
  const [buttonText, setButtonText] = useState("Submit Order");
  const [isButtonDisabled, setButtonDisabled] = useState(false);
  const navigate = useNavigate();
  const { state, dispatch } = useFormContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MetalBrushFormType>({
    resolver: zodResolver(MetalBrushFormSchema),
  });

  const handleSubmitOrder = async (data: MetalBrushFormType) => {
    setButtonText("Loading...");
    setButtonDisabled(true);
    console.log("Submitted Data:", data);
    if (!state.baseBrush) return;

    const payload: ICreateOrder = {
      specification: {
        attributes: {
          ...omit(data, ["comment", "baseBrush"]),
          comment: data.comment || "", // Set a default value if comment is undefined
        },
        baseBrush: state.baseBrush,
      },
      quantity: state.quantity,
      purpose: state.purpose,
    };

    try {
      console.log("Payload sent to API:", payload);

      const response = await api.post("/orders", payload);
      const data = response.data;

      if (response.status === 200) {
        console.log("Order Submitted:", data.data._id);
        navigate(`/order-confirmation?orderId=${data.data._id}`);
      } else {
        console.error("API request failed.");
      }
    } catch (error) {
      console.error("API request error:", error);
      setButtonDisabled(false);
      setButtonText("Submit Order");
    }
  };

  useEffect(() => {
    if (!(state.baseBrush || state.purpose || state.quantity)) {
      navigate("/");
    }
  }, [state, navigate]);
  return (
    <>
      <div className="grid grid-cols-2 h-full">
        <div className="col-span-1">
        {state.baseBrush && <BrushFileSlider brushSlug={state.baseBrush}/>}
        </div>

        <form
          onSubmit={handleSubmit((data) => handleSubmitOrder(data))}
          className="flex flex-col justify-between px-3 py-2"
        >
          <div className="grid grid-cols-2 gap-3 ">
            {/* <div><img src={MB} alt="Metal brush diagram" /></div> */}
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("brushLength") }}
                label="Brush Length (mm)"
                helpText={errors["brushLength"]?.message?.toString()}
              />
            </div>

            <div className="col-span-1">
              <Select
                selectProp={{
                  placeholder: "select backing width...",
                  ...register("materialBackingWidth"),
                }}
                helpText={errors["materialBackingWidth"]?.message?.toString()}
                label="Material Backing Width"
                options={[
                  { label: "4mm", value: "4mm" },
                  { label: "6mm", value: "6mm" },
                  { label: "8mm", value: "8mm" },
                  { label: "10mm", value: "10mm" },
                ]}
              />
            </div>
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("materialOverallHeight") }}
                label="Material Overall Heigth"
                helpText={errors["materialOverallHeight"]?.message?.toString()}
              />
            </div>
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("materialBristleTrim") }}
                label="Material Bristle Trim (mm)"
                helpText={errors["materialBristleTrim"]?.message?.toString()}
              />
            </div>
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("materialDiameter") }}
                label="Material Diameter (mm)"
                helpText={errors["materialDiameter"]?.message?.toString()}
              />
            </div>
            <div className="col-span-1">
            <Select
              selectProp={{
                placeholder: "Select a colour...",
                ...register("materialColour")
              }}
              label="Material Colour"
              options={colours}
              helpText={errors["materialColour"]?.message?.toString()}
            />
            </div>
            <div className="col-span-1">
              <Select
                selectProp={{
                  placeholder: "select material...",
                  ...register("materialType"),
                }}
                helpText={errors["materialType"]?.message?.toString()}
                label="Material Type"
                options={[
                  { label: "Don't Know", value: "dont't know" },
                  {
                    label: "Don't Know but can provide a sample",
                    value: "don't know but can provide sample",
                  },
                  { label: "Polypropylene", value: "polypropylene" },
                  { label: "Nylon", value: "nylon" },
                  { label: "Polyethylene", value: "polyethylene" },
                  {
                    label: "Natural Material (Java, Coco, Horsehair, etc)",
                    value: "natural material",
                  },
                  { label: "Other", value: "other" },
                ]}
              />
            </div>
            <div className="col-span-1">
              <Select
                selectProp={{
                  placeholder: "select holder...",
                  ...register("materialHolder"),
                }}
                helpText={errors["materialHolder"]?.message?.toString()}
                label="Brush Holder Type"
                options={[
                  { label: "F Channel", value: "fchannel" },
                  { label: "H Channel", value: "hchannel" },
                  { label: "45 Degree Channel", value: "dchannel" },
                  { label: "No Channel", value: "nochannel" },
                ]}
              />
            </div>
            <div className="col-span-2">
              <Textarea
                textareaProps={{ rows: 2, ...register("comment") }}
                label="Comment"
              />
            </div>
          </div>
          <br></br>
          <div className="flex justify-end">
          <button
            className="btn btn-primary"
            type="submit"
            disabled={isButtonDisabled}
            >{buttonText}</button>
          </div>
        </form>
      </div>
    </>
  );
}

export default MetalBrushForm;
