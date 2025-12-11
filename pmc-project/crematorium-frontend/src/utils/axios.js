import { ADD_USER, BOOKING_LIST, CREMANTION_TYPE, CREMANTION_TYPE_MANAGEMNET, GET_REPORT, GET_USER_LIST, LIST_OF_CEMETERIES, RELEASE_SLOT, SLOT_BOOKING, USER_ROLE } from "./api";
import axiosClient from "./Interceptor";


export const getCremationTypeData = async () => {
  const res = await axiosClient.get(CREMANTION_TYPE);
  return res.data;
};

export const getLCemetryLsit = async () => {
  const res = await axiosClient.get(LIST_OF_CEMETERIES);
  return res.data;
};

export const CEMETERY_AVAILABILITY = (cemeteryId) => `cemetryAvailabilty/${cemeteryId}/slots/availability`;
export const getCemeteryAvailability = async (cemeteryId) => {
  const res = await axiosClient.get(CEMETERY_AVAILABILITY(cemeteryId));
  return res.data;
};
export const RELEASE_SLOT_AVAILABILITY = (cemeteryId) => `cemetryAvailabilty/${cemeteryId}/slots/releaseAvailability`;
export const getReleaseAvailability = async (cemeteryId) => {
  const res = await axiosClient.get(RELEASE_SLOT_AVAILABILITY(cemeteryId));
  return res.data;
};

export const slotBooking = async (formData) => {
  const res = await axiosClient.post(SLOT_BOOKING, formData, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};
export const releaseSlot = async (payload) => {
  const res = await axiosClient.put(RELEASE_SLOT, payload, {
  });
  return res.data;
};

export const createCremationType = async (formData) => {
  const res = await axiosClient.post(CREMANTION_TYPE_MANAGEMNET, formData, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

export const addUser = async (formData) => {
  const res = await axiosClient.post(ADD_USER, formData, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

export const getRoleLsit = async () => {
  const res = await axiosClient.get(USER_ROLE);
  return res.data;
};

export const getBookingList = async (filters = {}) => {
  const res = await axiosClient.get(BOOKING_LIST, {
    params: filters
  });
  return res.data;
};
export const getUsersList = async () => {
  const res = await axiosClient.get(GET_USER_LIST);
  return res.data;
};
export const updateUser = async (id, data) => {
  try {
    const res = await axiosClient.put(`/edit-user/${id}`, data);
    return res.data;
  } catch (err) {
    console.error("Error updating user:", err);
    throw err;
  }
};
export const getReport = async () => {
  const res = await axiosClient.get(GET_REPORT);
  return res.data;
};