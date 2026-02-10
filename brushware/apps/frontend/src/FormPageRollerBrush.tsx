import React, { useState, useEffect, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import RB from "./images/RollerBrushSpecs.png";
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
import { RollerBrushCanvas } from "./3DModel/RollerBrush";
import { IBrushFile } from "./types/brush-file";
import { CaretLeftFill, CaretRightFill } from "react-bootstrap-icons";
import BrushFileSlider from "./components/BrushFileSlider";

// Roller Brush form page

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

const RollerBrushFormSchema = z.object({
  a: z.string().transform(tranformStringToFloat),
  b: z.string().transform(tranformStringToFloat),
  c: z.string().transform(tranformStringToFloat),
  d: z.string().transform(tranformStringToFloat),
  e: z.string().transform(tranformStringToFloat),
  driveShaft: z.string().nonempty("Please select a valid drive shaft option"),
  internalDiameter: z
    .string()
    .optional()
    .transform((val, ctx) => {
      if (!val) return 0;
      tranformStringToFloat(val, ctx);
    }),
  pinWidth: z
    .string()
    .optional()
    .transform((val, ctx) => {
      if (!val) return 0;
      tranformStringToFloat(val, ctx);
    }),
  pinLength: z
    .string()
    .optional()
    .transform((val, ctx) => {
      if (!val) return 0;
      tranformStringToFloat(val, ctx);
    }),
  pinGap: z
    .string()
    .optional()
    .transform((val, ctx) => {
      if (!val) return 0;
      tranformStringToFloat(val, ctx);
    }),
  keywayWidth: z
    .string()
    .optional()
    .transform((val, ctx) => {
      if (!val) return 0;
      tranformStringToFloat(val, ctx);
    }),
  filamentDiameter: z.string().transform(tranformStringToFloat),
  sample: z.string(),
  materialType: z.string(),
  comment: z.string().optional(),
});

type RollerBrushFormType = z.infer<typeof RollerBrushFormSchema>;

function FormPageRollerBrush() {
  const [selectedOption, setSelectedOption] = useState("");
  const [buttonText, setButtonText] = useState("Submit Order");
  const [isButtonDisabled, setButtonDisabled] = useState(false);
  const showInternalDiameterOptions = [
    "keyway",
    "circular1pin",
    "circular2pin",
    "circular",
  ];
  const showPinSpecs = ["circular1pin", "circular2pin"];
  const showPinGap = ["circular2pin"];
  const showKeyway = ["keyway"];

  const navigate = useNavigate();
  const { state, dispatch } = useFormContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RollerBrushFormType>({
    resolver: zodResolver(RollerBrushFormSchema),
  });

  const handleSubmitOrder = (data: RollerBrushFormType) => {
    setButtonText("Loading...");
    setButtonDisabled(true);
    if (!state.baseBrush) return;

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
      return;
    }
   
  }, [state, navigate]);

  //   Handler to update the selectedOption state
  const handleDriveShaftChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedOption(event.target.value);
  };




  return (
    <>
      <div className="grid grid-cols-2 h-full">
        <div className="col-span-1 h-full">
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
                  label="Drive Shaft"
                  options={[
                    { label: "Choose here", value: "" }, // placeholder option
                    { label: "Circular", value: "circular" },
                    {
                      label: "Square",
                      value: "square",
                    },
                    { label: "Circular with 1 pin", value: "circular1pin" },
                    { label: "Circular with 2 pins", value: "circular2pin" },
                    { label: "Circular with keyway", value: "keyway" },
                  ]}
                />
              </div>
              {/* Display the "Internal Diameter" input only if a specific option is selected */}
              {showInternalDiameterOptions.includes(selectedOption) && (
                <div className="col-span-1">
                  <Input
                    inputProps={{ ...register("internalDiameter") }}
                    label="Internal Diameter (mm)"
                    helpText={errors["internalDiameter"]?.message?.toString()}
                  />
                </div>
              )}
              {/* Display the pin measurements input only if a specific option is selected */}
              {showPinSpecs.includes(selectedOption) && (
                <div className="col-span-1">
                  <Input
                    inputProps={{ ...register("pinWidth") }}
                    label="Pin Width (mm)"
                    helpText={errors["pinWidth"]?.message?.toString()}
                  />
                </div>
              )}
              {showPinSpecs.includes(selectedOption) && (
                <div className="col-span-1">
                  <Input
                    inputProps={{ ...register("pinLength") }}
                    label="Pin Length (mm)"
                    helpText={errors["pinLength"]?.message?.toString()}
                  />
                </div>
              )}
              {showPinGap.includes(selectedOption) && (
                <div className="col-span-1">
                  <Input
                    inputProps={{ ...register("pinGap") }}
                    label="Gap Between Pins (mm)"
                    helpText={errors["pinGap"]?.message?.toString()}
                  />
                </div>
              )}
              {showKeyway.includes(selectedOption) && (
                <div className="col-span-1">
                  <Input
                    inputProps={{ ...register("keywayWidth") }}
                    label="Keyway width (mm)"
                    helpText={errors["keywayWidth"]?.message?.toString()}
                  />
                </div>
              )}
              <div className="col-span-1">
                <Select
                  selectProp={{
                    placeholder: "sample",
                    ...register("sample"),
                  }}
                  helpText={errors["sample"]?.message?.toString()}
                  label="Sample Available?"
                  options={[
                    { label: "Yes", value: "yes" },
                    {
                      label: "No",
                      value: "no",
                    },
                  ]}
                />
              </div>
              <div className="col-span-1">
                <Input
                  inputProps={{ ...register("filamentDiameter") }}
                  label="Filament Diameter (mm)"
                  helpText={errors["filamentDiameter"]?.message?.toString()}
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
              <div className="col-span-2 flex justify-end">
                <button
                  className="btn btn-primary"
                  type="submit"
                  disabled={isButtonDisabled}
                >
                  {buttonText}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default FormPageRollerBrush;
