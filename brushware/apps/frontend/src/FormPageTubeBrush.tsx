import { FormActionType, useFormContext } from "./contexts/BrushFormContext";
import Input from "./components/Input";
import Select from "./components/Select";
import Textarea from "./components/Textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { omit } from "lodash";
import api from "./utils/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ICreateOrder } from "./types/order";
import BrushFileSlider from "./components/BrushFileSlider";

// Tube Brush form page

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

const TubeBrushFormSchema = z.object({
  brushLength: z
    .string({ required_error: "Please enter brush length" })
    .transform(tranformStringToFloat),
  materialSpread: z.string().transform(tranformStringToFloat),
  materialOverallDiameter: z.string().transform(tranformStringToFloat),
  materialColour: z.string(),
  materialDiameter: z.string().transform(tranformStringToFloat),
  materialType: z.string(),
  topTip: z.string(),
  bottomTip: z.string({ required_error: "Please select bottom tip" }),
  comment: z.string().optional(),
});

type TubeFrushFormType = z.infer<typeof TubeBrushFormSchema>;

function FormPageTubeBrush() {
  const navigate = useNavigate()
  const { state, dispatch } = useFormContext();
  const [buttonText, setButtonText] = useState("Submit Order");
  const [isButtonDisabled, setButtonDisabled] = useState(false);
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
    { label: "Violet", value: "violet" }
  ];
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TubeFrushFormType>({
    resolver: zodResolver(TubeBrushFormSchema),
  });

  
  const handleSubmitOrder = (data: TubeFrushFormType) => {
    setButtonDisabled(true);
    setButtonText("Loading...")
    if (!state.baseBrush) return 

    dispatch({
      type: FormActionType.UPDATE,
      payload: {
        ...state,
        attributes: omit(data, ["comment"]),
        comment: data.comment,
      },
    });

    const payload: ICreateOrder = {
      specification: {
        
        attributes: {
          ...state.attributes,
          ...omit(data, ["comment", "baseBrush"]),
        } as {[key: string]: any},
        comment: data.comment,
        baseBrush: state.baseBrush,
      },

      purpose: state.purpose,
      quantity: state.quantity,
    }
    api
      .post("/orders", payload)
      .then((res) => navigate(`/order-confirmation?orderId=${res.data.data._id}`))
      .catch((err) => {
        console.error(err);
        console.error(err.response.data); 
        setButtonDisabled(false);
        setButtonText("Submit Order");
      });
  };


  useEffect(() => {
    if(!(state.baseBrush || state.purpose || state.quantity)){
      navigate("/")
    }
  }, [state, navigate])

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
          <div className="grid grid-cols-2 gap-2 ">
          <div className="col-span-1">
            <Input
              inputProps={{ ...register("brushLength") }}
              label="Brush Length (mm)"
              helpText={errors["brushLength"]?.message?.toString()}
            />
          </div>
          <div className="col-span-1">
            <Input
              inputProps={{ ...register("materialSpread") }}
              label="Material Spread (mm)"
              helpText={errors["materialSpread"]?.message?.toString()}
            />
          </div>
          <div className="col-span-1">
            <Input
              inputProps={{ ...register("materialOverallDiameter") }}
              label="Material Overall Diameter (mm)"
              helpText={errors["materialOverallDiameter"]?.message?.toString()}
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
            <Input
              inputProps={{ ...register("materialDiameter") }}
              label="Material Thickness/Diameter (mm)"
              helpText={errors["materialDiameter"]?.message?.toString()}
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
                placeholder: "select top tip...",
                ...register("topTip"),
              }}
              helpText={errors["topTip"]?.message?.toString()}
              label="Top Tip"
              options={[
                { label: "Straight", value: "straight" },
                { label: "Fan Tip", value: "fan tip" },
              ]}
            />
          </div>

          <div className="col-span-1">
            <Select
              selectProp={{
                placeholder: "select button tip...",
                ...register("bottomTip"),
              }}
              helpText={errors["bottomTip"]?.message?.toString()}
              label="Button Tip"
              options={[
                { label: "Circle/Loop", value: "circle/loop" },
                { label: "Open", value: "open" },
                { label: "Straight", value: "open" },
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

export default FormPageTubeBrush;
