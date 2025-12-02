"use server";

import { saveMeal } from "./meals";
import { redirect } from "next/navigation";

const isInvalidText = (text) => {
  return !text && text?.trim() === "";
};
export async function shareMeals(prevData, formData) {
  const meals = {
    title: formData.get("title"),
    image: formData.get("image"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    creator: formData.get("name"),
    creator_email: formData.get("email"),
  };

  if (
    isInvalidText(meals.title) ||
    isInvalidText(meals.summary) ||
    isInvalidText(meals.instructions) ||
    isInvalidText(meals.creator) ||
    !meals?.creator_email?.includes("@")
  ) {
    return { message: "Invalid input!" };
  }
  await saveMeal(meals);
  redirect("/meals");
}
