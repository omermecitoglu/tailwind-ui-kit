import { useRender } from "@base-ui/react/use-render";

const JustSpan = ({
  render,
  ...props
}: useRender.ComponentProps<"span">) => {
  return useRender({
    defaultTagName: "span",
    render,
    props,
  });
};

export default JustSpan;
