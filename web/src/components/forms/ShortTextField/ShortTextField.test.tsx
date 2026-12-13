import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderWithFormProvider, screen } from "../test-utils";
import { ShortTextField } from "./ShortTextField";

describe("ShortTextField", () => {
  it("renders field", () => {
    renderWithFormProvider(
      <ShortTextField
        label="Reason for name change"
        name="reasonForChangingName"
      />,
    );

    const customField = screen.getByLabelText("Reason for name change");
    expect(customField).toBeInTheDocument();
    expect(customField).toHaveAttribute("name", "reasonForChangingName");
  });

  it("supports optional description", () => {
    renderWithFormProvider(
      <ShortTextField
        label="Reason for name change"
        name="reasonForChangingName"
        description="A custom description"
      />,
    );

    const description = screen.getByText("A custom description");
    expect(description).toBeInTheDocument();
  });

  it("allows entering text", async () => {
    renderWithFormProvider(
      <ShortTextField
        label="Reason for name change"
        name="reasonForChangingName"
      />,
    );

    const customField = screen.getByLabelText("Reason for name change");
    await userEvent.type(customField, "Hello, world!");
    expect(customField).toHaveValue("Hello, world!");
  });

  it("supports optional children", () => {
    renderWithFormProvider(
      <ShortTextField
        label="Reason for name change"
        name="reasonForChangingName"
      >
        <div data-testid="child-component">Additional Info</div>
      </ShortTextField>,
    );

    const childComponent = screen.getByTestId("child-component");
    expect(childComponent).toBeInTheDocument();
  });

  it("shows the message from validate for an invalid value", async () => {
    renderWithFormProvider(
      <form>
        <ShortTextField
          label="Height"
          name="height"
          validate={(value) => (/^\d+\/\d+$/.test(value) ? null : "Invalid")}
        />
        <button type="submit">Submit</button>
      </form>,
    );

    const field = screen.getByLabelText("Height");
    await userEvent.type(field, "59");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Invalid")).toBeInTheDocument();

    await userEvent.clear(field);
    await userEvent.type(field, "5/9");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.queryByText("Invalid")).not.toBeInTheDocument();
  });
});
