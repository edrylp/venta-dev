import api from "./client";

export const getListings = (params, signal) =>
  api.get("/listings", { params, signal });

export const getListing = (id, signal) =>
  api.get(`/listings/${id}`, { signal });
