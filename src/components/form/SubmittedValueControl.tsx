"use client";
import { Field } from "@base-ui/react/field";
import { type ComponentProps, type ComponentPropsWithRef, use, useSyncExternalStore } from "react";
import { type RenderProp, useRender } from "../../utils/render";
import { FieldContext } from "./FieldContext";
import type { FieldState } from "./fieldTypes";

type SubmittedValueControlProps = Omit<ComponentProps<"input">, "name" | "value" | "defaultValue" | "onChange"> & {
  /** The name to submit under, outside a `BaseField`. Inside one, the field's name is used. */
  name?: string,
  /** What the form submits, through a hidden input. */
  submittedValue: string,
  /** What the visible control shows. */
  displayedValue: string,
  /** Called with the visible control's new value and the DOM event that changed it. */
  onDisplayedValueChange: (value: string, event: Event) => void,
  /**
   * Renders the visible control empty on the server and until hydration ends, for a displayed value
   * that depends on the browser (e.g. its time zone). The hidden input has its value from the start.
   */
  clientOnlyDisplay?: boolean,
  render?: RenderProp<"input", FieldState>,
};

type InputProps = {
  render?: RenderProp<"input", FieldState>,
  props: ComponentPropsWithRef<"input">,
  state?: FieldState,
};

const Input = ({ render, props, state }: InputProps) => useRender({ defaultTagName: "input", render, props, state });

// Nothing to subscribe to: the snapshot only differs between the server (and hydration) and the client
const noop = () => undefined;
const subscribe = () => noop;

/**
 * Submits something other than what it shows: a hidden input carries the name and `submittedValue`,
 * and the visible control is Base UI's `Field.Control` without a name, so it keeps the label wiring,
 * `aria-*`, the field state attributes and validation but is never submitted.
 * Internal until a second component needs it (#59).
 */
const SubmittedValueControl = ({
  name,
  submittedValue,
  displayedValue,
  onDisplayedValueChange,
  clientOnlyDisplay = false,
  render,
  form,
  ...otherProps
}: SubmittedValueControlProps) => {
  const field = use(FieldContext);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const submittedName = field?.name ?? name;

  const hiddenInput = (disabled: boolean | undefined) => (
    <input type="hidden" name={submittedName} value={submittedValue} form={form} disabled={disabled} />
  );

  if (clientOnlyDisplay && !hydrated) {
    // Not a `Field.Control`: the field takes its initial value from the first control that registers,
    // and an empty one would make the field dirty as soon as the real value shows up
    return (
      <>
        {hiddenInput(otherProps.disabled)}
        <Input render={render} props={{ ...otherProps, form, defaultValue: "" }} />
      </>
    );
  }

  return (
    <Field.Control
      {...otherProps}
      form={form}
      value={displayedValue}
      onValueChange={(value, details) => onDisplayedValueChange(value, details.event)}
      // The function form drops the name Base UI gives the control, so only the hidden input is submitted
      render={(controlProps, state) => {
        const { name: _name, ...props } = controlProps as ComponentPropsWithRef<"input">;
        return (
          <>
            {hiddenInput(state.disabled)}
            <Input render={render} props={props} state={state} />
          </>
        );
      }}
    />
  );
};

export default SubmittedValueControl;
