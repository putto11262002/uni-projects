
import StripBrushMeasurements from "./images/StripBrushMeasurements.png";
import Input from "./components/Input";
import { Controller, useForm } from "react-hook-form";
import { FormActionType, useFormContext } from "./contexts/BrushFormContext";
import {  z } from "zod";
import Select from "./components/Select";
import { zodResolver } from "@hookform/resolvers/zod";
import { omit } from "lodash";
import { useEffect, useState } from "react";
import { ICreateOrder } from "./types/order";
import api from "./utils/api";
import Textarea from "./components/Textarea";
import { useNavigate } from "react-router-dom";
import BrushFileSlider from "./components/BrushFileSlider";
 

// Strip brush form page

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

const CreateStripBrushFormSchema = z.object({
  length: z.string().transform(tranformStringToFloat),
  width: z.string().transform(tranformStringToFloat),
  backingHeight: z.string().transform(tranformStringToFloat),
  materialHeight: z.string().transform(tranformStringToFloat),
  backingMaterial: z.string(),
  rowNumber: z
    .string()
    .nonempty("Please enter a row number")
    .transform(tranformStringToFloat),
  materialType: z.string(),
  bristleMeasurementA: z.string().transform(tranformStringToFloat),
  bristleMeasurementB: z.string().transform(tranformStringToFloat),
  bristleMeasurementC: z.string().nonempty("Please enter a measurement").transform(tranformStringToFloat),
  materialColour: z.string(),
  overallHeight: z.string().transform(tranformStringToFloat),
  materialDiameter: z.string().transform(tranformStringToFloat),
  bristleTrimHeight: z.string().transform(tranformStringToFloat),
  comment: z.string().optional(),
 

});

function FormPageStripBrush() {
  const { state, dispatch } = useFormContext();
  const navigate = useNavigate()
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
    { label: "Violet", value: "violet" },
  ];
  const {
    register,

    formState: { errors },
    control,
    handleSubmit,
  } = useForm<z.infer<typeof CreateStripBrushFormSchema>>({
    resolver: zodResolver(CreateStripBrushFormSchema),
  });

 const handleSubmitOrder = (data: z.infer<typeof CreateStripBrushFormSchema>) => {
  setButtonText("Loading...");
  setButtonDisabled(true);
  if (!state.baseBrush) return;

    dispatch({
      type: FormActionType.UPDATE,
      payload: {
        ...state,
       attributes: omit(data, ['commnet']),
       comment: data.comment
      },
    });

    const payload: ICreateOrder = {
      specification: {
        attributes: {
          ...state.attributes, 
          ...omit(data, ['comment', 'baseBrush'])
        } as {[key: string]: any},
        comment: data.comment,
        baseBrush: state.baseBrush,
      },
      purpose: state.purpose,
      quantity: state.quantity,
      }

      api.post("/orders", payload)
      .then((res) => navigate(`/order-confirmation?orderId=${res.data.data._id}`))
      .catch((err) => {
      console.error(err);
      setButtonDisabled(false);
      setButtonText("Submit Order");
    });
};

  return (
    <>
      <div className="grid grid-cols-2 h-full">
      <div className="col-span-1">
        {state.baseBrush && <BrushFileSlider brushSlug={state.baseBrush}/>}
        </div>

        <div className="col-span-1 overflow-y-scroll h-[86vh] px-3 py-2">
          <form
            onSubmit={handleSubmit((data) => handleSubmitOrder(data))}
            className="grid grid-cols-2 gap-2"
          >
            <div className="col-span-2 ">
              <label className="label">Backing material</label>

              <Controller
                control={control}
                name="backingMaterial"
                render={({ field: { value, onChange } }) => (
                  <div className="flex gap-3">
                    <div className="flex gap-2 items-center">
                      <input
                        checked={value === "plastic"}
                        onChange={() => onChange("plastic")}
                        type="checkbox"
                        className="checkbox"
                      />
                      <label className="label">Plastic</label>
                    </div>
                    <div className="flex gap-2 items-center">
                      <input
                        checked={value === "wood"}
                        onChange={() => onChange("wood")}
                        type="checkbox"
                        className="checkbox"
                      />
                      <label className="label">Wood</label>
                    </div>
                  </div>
                )}
               
              />
             {errors['backingMaterial'] && <label className="label text-xs text-error">{errors['backingMaterial']?.message?.toString()}</label>}
            </div>

            <div className="col-span-1">
              <Input
                inputProps={{ ...register("length") }}
                label="Length (mm)"
                helpText={errors["length"]?.message?.toString()}
              />
            </div>

            <div className="col-span-1">
              <Input
                inputProps={{ ...register("width") }}
                label="Width (Fill Face) (mm)"
                helpText={errors["width"]?.message?.toString()}
              />
            </div>

            <div className="col-span-1">
              <Input
                inputProps={{ ...register("backingHeight") }}
                label="Backing height (mm)"
                helpText={errors["backingHeight"]?.message?.toString()}
              />
            </div>

            <div className="col-span-1">
              <Input
                inputProps={{ ...register("materialHeight") }}
                label="Material height (mm)"
                helpText={errors["materialHeight"]?.message?.toString()}
              />
            </div>

            <div className="col-span-2">
              <Input
                label="Row number"
                helpText={errors["rowNumber"]?.message?.toString()}
                inputProps={{ type: "number", ...register("rowNumber") }}
              />
            </div>

            <div className="col-span-2 grid grid-cols-2 gap-2 py-2">
              <div className="col-span-1  flex items-center h-full">
                <img
                  src={StripBrushMeasurements}
                  alt="Measurements"
                  className=""
                />
              </div>

              <div className="col-span-1 flex flex-col gap-2">
                <div>
                  <Input helpText={errors['bristleMeasurementA']?.message?.toString()} inputProps={{...register("bristleMeasurementA")}} label="Measurement A" />
                </div>

                <div>
                  <Input helpText={errors['bristleMeasurementB']?.message?.toString()} inputProps={{...register("bristleMeasurementB")}} label="Measurement B" />
                </div>

                <div>
                  <Input helpText={errors['bristleMeasurementC']?.message?.toString()}  inputProps={{...register("bristleMeasurementC")}} label="Measurement C" />
                </div>
              </div>
            </div>

            <div className="col-span-1">
              <Input inputProps={{...register("overallHeight")}} helpText={errors['overallHeight']?.message?.toString()} label="Overall brush height (mm)" />
            </div>

            <div className="col-span-1">
              <Input inputProps={{...register("bristleTrimHeight")}} helpText={errors['bristleTrimHeight']?.message?.toString()}  label="Bristle Trim Height (mm):" />
            </div>

            <div className="col-span-1">
              <Input inputProps={{...register("materialDiameter")} }helpText={errors['materialDiameter']?.message?.toString()} label="Material Diameter (mm):" />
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

            <div className="col-span-2">
            <Textarea
              textareaProps={{ rows: 2, ...register("comment") }}
              label="Comment"
            />
          </div>

            <div className="col-span-2 pt-3 flex justify-end">
              <button 
              className="btn btn-primary"
              type="submit"
              disabled={isButtonDisabled}
              >{buttonText}</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default FormPageStripBrush;
