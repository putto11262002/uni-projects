import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import RB from "./images/RollerBrushSpecs.png";
import TrimA from "./images/TrimA.png";
import TrimB from "./images/TrimB.png";
import { FormActionType, useFormContext } from "./contexts/BrushFormContext";
import Input from "./components/Input";
import Select from "./components/Select";
import Textarea from "./components/Textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { omit } from "lodash";
import api from "./utils/api";
import { ICreateOrder } from "./types/order";
import { PlasticRollerBrushCanvas } from "./3DModel/PlasticRollerBrush";
import BrushFileSlider from "./components/BrushFileSlider";

//Plastic Roller Brush form page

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

const PlasticRollerBrushFormSchema = z.object({
  a: z.string().transform(tranformStringToFloat),
  b: z.string().transform(tranformStringToFloat),
  c: z.string().transform(tranformStringToFloat),
  d: z.string().transform(tranformStringToFloat),
  e: z.string().transform(tranformStringToFloat),
  driveShaft: z
    .string()
    .nonempty("Please select a valid drive shaft option")
    .optional(),
  sample: z.string().nonempty("Please select a valid sample option").optional(),
  materialType: z.string().optional(),
  guage: z.string().transform(tranformStringToFloat).optional().optional(),
  trim: z.string().nonempty("Please select a valid trim option").optional(),
  trimStyle: z
    .string()
    .nonempty("Please select a valid trim option")
    .optional(),
  comment: z.string().optional(),
  keywayWidth: z.string().transform(tranformStringToFloat).optional(),
});

type PlasticRollerBrushFormType = z.infer<typeof PlasticRollerBrushFormSchema>;

function FormPagePlasticRollerBrush() {
  const [buttonText, setButtonText] = useState("Submit Order");
  const [isButtonDisabled, setButtonDisabled] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [selectedTrim, setSelectedTrim] = useState("");
  const showKeyway = ["keyway"];
  const showTrimStyles = ["corrugated"];

  const navigate = useNavigate();
  const location = useLocation();
  const [selectedBrush, setSelectedBrush] = useState<string | undefined>(
    undefined
  );
  const { state, dispatch } = useFormContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlasticRollerBrushFormType>({
    resolver: zodResolver(PlasticRollerBrushFormSchema),
  });
  // Set the selected brush type from the query parameter
  useEffect(() => {
    if (location.state?.selectedBrush) {
      setSelectedBrush(location.state.selectedBrush);
    }
  }, [location.state]);

  console.log({ errors });

  console.log("BEFORE SUBMIT");

  const handleSubmitOrder = (data: PlasticRollerBrushFormType) => {
    setButtonText("Loading...")
    setButtonDisabled(true);
    if (!state.baseBrush) return;
    console.log("BEFORE DISPATCH");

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
        } as { [key: string]: any },
        comment: data.comment,
        baseBrush: state.baseBrush,
      },
      quantity: state.quantity,
      purpose: state.purpose,
    };
    api
      .post("/orders", payload)
      .then((res) =>
        navigate(`/order-confirmation?orderId=${res.data.data._id}`)
      )
      .catch((err) => {
        console.error(err);
        setButtonDisabled(false);
        setButtonText("Submit Order");
      });
  };
  useEffect(() => {
    if (!(state.baseBrush || state.purpose || state.quantity)) {
      navigate("/");
    }
  }, [state, navigate]);
  // Handler to update the selectedOption state
  const handleDriveShaftChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedOption(event.target.value);
  };

  const handleTrimChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTrim(event.target.value);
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
          className="flex flex-col justify-between px-3 py-2"
        >
          <img src={RB} alt="Roller brush diagram" />

          <div className="grid grid-cols-2 gap-3 ">
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("a") }}
                label="A (mm)"
                helpText={errors["a"]?.message?.toString()}
              />
            </div>
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("b") }}
                label="B (mm)"
                helpText={errors["b"]?.message?.toString()}
              />
            </div>
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("c") }}
                label="C (mm)"
                helpText={errors["c"]?.message?.toString()}
              />
            </div>
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("d") }}
                label="D (mm)"
                helpText={errors["d"]?.message?.toString()}
              />
            </div>
            <div className="col-span-1">
              <Input
                inputProps={{ ...register("e") }}
                label="E (mm)"
                helpText={errors["e"]?.message?.toString()}
              />
            </div>

            <div className="col-span-1">
              <Select
                selectProp={{
                  placeholder: "Select drive shaft...",
                  ...register("driveShaft"),
                  onChange: handleDriveShaftChange,
                }}
                helpText={errors["driveShaft"]?.message?.toString()}
                label="Drive Shaft Shape"
                options={[
                  { label: "Choose here", value: "" }, // placeholder option
                  { label: "Square", value: "square" },
                  { label: "Circular with keyway", value: "keyway" },
                ]}
              />
            </div>
            {/* Display the "Internal Diameter" input only if a specific option is selected */}
            {showKeyway.includes(selectedOption) && (
              <div className="col-span-1">
                <Input
                  inputProps={{ ...register("keywayWidth") }}
                  label="Keyway Width (mm)"
                  helpText={errors["keywayWidth"]?.message?.toString()}
                />
              </div>
            )}
            <div className="col-span-1"></div>
            <div className="col-span-1"></div>
            <div className="col-span-1">
              <Select
                selectProp={{
                  placeholder: "sample",
                  ...register("sample"),
                }}
                helpText={errors["sample"]?.message?.toString()}
                label="Sample available?"
                options={[
                  { label: "Choose here...", value: "" },
                  { label: "Yes", value: "yes" },
                  { label: "No", value: "no" },
                ]}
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
              <Input
                inputProps={{ ...register("guage") }}
                label="Guage (mm)"
                helpText={errors["guage"]?.message?.toString()}
              />
            </div>
            <div className="col-span-2">
              <Select
                selectProp={{
                  placeholder: "trim",
                  ...register("trim"),
                  onChange: handleTrimChange, // Assuming you have a change handler, otherwise remove this
                }}
                helpText={errors["trim"]?.message?.toString()}
                label="Trim"
                options={[
                  { label: "Choose here...", value: "" },
                  { label: "Flat", value: "flat" },
                  { label: "Corrugated", value: "corrugated" },
                ]}
              />
            </div>
            {showTrimStyles.includes(selectedTrim) && (
              <div className="col-span-1">
                <div>
                  <input type="radio" value="1" {...register("trimStyle")} />
                  <img src={TrimA} alt="Trim A" />
                </div>
                <div>
                  <input type="radio" value="2" {...register("trimStyle")} />
                  <img src={TrimB} alt="Trim B" />
                </div>
                {errors["trimStyle"] && (
                  <span>{errors["trimStyle"].message}</span>
                )}
              </div>
            )}
            <div className="col-span-2">
              <Textarea
                textareaProps={{ rows: 2, ...register("comment") }}
                label="Comment"
              />
            </div>
            <div className="flex justify-end">
            <button
            className="btn btn-primary"
            type="submit"
            disabled={isButtonDisabled}
            >{buttonText}</button>            </div>
          </div>
        </form>
        </div>
      </div>
    </>
  );
}

export default FormPagePlasticRollerBrush;
