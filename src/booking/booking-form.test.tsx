// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { en } from "../content/en";
import { pt } from "../content/pt";
import { BookingForm } from "./booking-form";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  // jsdom has no layout, so it does not have this function.
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function openForm(moment = "2026-03-11T10:00:00Z") {
  vi.setSystemTime(moment);
  render(<BookingForm content={pt.bookingForm} />);
  return userEvent.setup();
}

const dayField = () => screen.getByLabelText<HTMLInputElement>("Dia");
const timeField = () => screen.getByLabelText<HTMLSelectElement>("Hora");
const nameField = () => screen.getByLabelText<HTMLInputElement>("Nome");
const phoneField = () => screen.getByLabelText<HTMLInputElement>("Telemóvel");
const submitButton = () => screen.getByRole("button", { name: "Pedir mesa" });

describe("a full booking", () => {
  test("starts on the next open day, at 20:00, for 2", () => {
    // A Sunday, so the next open day is Tuesday.
    openForm("2026-03-15T10:00:00Z");

    expect(dayField().value).toBe("2026-03-17");
    expect(timeField().value).toBe("20:00");
    expect(screen.getByRole("option", { name: "2 pessoas" })).toHaveProperty(
      "selected",
      true,
    );
  });

  test("shows the confirmation and moves the focus to it", async () => {
    const user = openForm();

    await user.clear(dayField());
    await user.type(dayField(), "2026-03-13");
    await user.type(nameField(), "Marta Sousa");
    await user.type(phoneField(), "912 345 678");
    await user.click(submitButton());

    const title = screen.getByRole("heading", {
      name: "Mesa para 2, sexta às 20:00",
    });
    expect(document.activeElement).toBe(title);
    expect(title.scrollIntoView).toHaveBeenCalled();
    expect(screen.queryByLabelText("Dia")).toBeNull();
  });

  test("names a large group", async () => {
    const user = openForm();

    await user.selectOptions(screen.getByLabelText("Pessoas"), "Mais de 8");
    await user.type(nameField(), "Marta Sousa");
    await user.type(phoneField(), "912345678");
    await user.click(submitButton());

    screen.getByRole("heading", {
      name: "Mesa para mais de 8, quinta às 20:00",
    });
  });
});

describe("errors", () => {
  test("appear only after pressing the button", async () => {
    const user = openForm();

    await user.type(phoneField(), "91234");
    await user.tab();
    expect(screen.queryByText("Faltam números. São 9 no total.")).toBeNull();

    await user.click(submitButton());
    screen.getByText("Faltam números. São 9 no total.");
    screen.getByText("Escreva o seu nome.");
  });

  test("move the focus to the first field, which reads its message", async () => {
    const user = openForm();

    await user.click(submitButton());

    const field = screen.getByRole("textbox", {
      name: "Nome",
      description: "Escreva o seu nome.",
    });
    expect(document.activeElement).toBe(field);
    expect(field.getAttribute("aria-invalid")).toBe("true");
  });

  test("disappear when the field is corrected", async () => {
    const user = openForm();

    await user.click(submitButton());
    await user.type(nameField(), "M");

    expect(screen.queryByText("Escreva o seu nome.")).toBeNull();
    expect(nameField().getAttribute("aria-invalid")).toBe("false");
    screen.getByText("Escreva o seu número.");
  });

  test("explain that Monday is closed", async () => {
    const user = openForm();

    await user.clear(dayField());
    await user.type(dayField(), "2026-03-16");
    await user.click(submitButton());

    screen.getByText("À segunda estamos fechados. Escolha outro dia.");
    expect(document.activeElement).toBe(dayField());
  });
});

test("today at 13:15, lunch cannot be chosen and the time moves to dinner", async () => {
  const user = openForm("2026-03-11T13:15:00Z");

  await user.selectOptions(timeField(), "12:30");
  await user.clear(dayField());
  await user.type(dayField(), "2026-03-11");

  expect(timeField().value).toBe("19:00");
  expect(screen.getByRole("option", { name: "14:00" })).toHaveProperty(
    "disabled",
    true,
  );
});

test("going back to change keeps everything filled in", async () => {
  const user = openForm();

  await user.type(nameField(), "Marta Sousa");
  await user.type(phoneField(), "+44 7911 123456");
  await user.selectOptions(timeField(), "13:00");
  await user.selectOptions(
    screen.getByLabelText("Onde quer ficar"),
    "Perto da grelha",
  );
  await user.type(screen.getByLabelText(/^Alergias/), "Nozes");
  await user.click(submitButton());
  await user.click(screen.getByRole("button", { name: "Mudar o pedido" }));

  expect(document.activeElement).toBe(dayField());
  expect(dayField().value).toBe("2026-03-12");
  expect(timeField().value).toBe("13:00");
  expect(nameField().value).toBe("Marta Sousa");
  expect(phoneField().value).toBe("+44 7911 123456");
  screen.getByDisplayValue("Perto da grelha");
  screen.getByDisplayValue("Nozes");
});

test("the English form explains the phone number, also next to its error", async () => {
  render(<BookingForm content={en.bookingForm} />);
  const help = "With country code, starting with +";

  screen.getByRole("textbox", { name: "Mobile number", description: help });
  await userEvent.click(screen.getByRole("button", { name: "Request table" }));

  screen.getByRole("textbox", {
    name: "Mobile number",
    description: `${help} Enter your number.`,
  });
});

test("the English form has its own confirmation", async () => {
  vi.setSystemTime("2026-03-11T10:00:00Z");
  render(<BookingForm content={en.bookingForm} />);
  const user = userEvent.setup();

  await user.selectOptions(screen.getByLabelText("People"), "More than 8");
  await user.type(screen.getByLabelText("Name"), "Marta Sousa");
  await user.type(screen.getByLabelText("Mobile number"), "+44 7911 123456");
  await user.click(screen.getByRole("button", { name: "Request table" }));

  screen.getByRole("heading", {
    name: "Table for more than 8, Thursday at 20:00",
  });
});
