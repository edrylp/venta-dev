import api from "./client";

export const getListings = (params, signal) =>
  api.get("/listings", { params, signal });
