import { Field, Input, Select } from "./CommonFields";

// CremationTypeForm section
export const CremationTypeForm = ({ formData, onChange, errors }) => {
  return (
    <form className="space-y-4">
      <Field label="Type Name" error={errors.type_name}>
        <Input
          name="type_name"
          placeholder="Enter type"
          value={formData.type_name}
          onChange={onChange}
          className={errors.type_name ? "border-rose-500" : ""}
        />
      </Field>
      <Field label="Status">
        <Select name="status" value={formData.status} onChange={onChange}>
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </Select>
      </Field>
    </form>
  );
};

// CemeteryForm section
export const CemeteryForm = ({ formData, onChange, errors }) => (
  <form className="space-y-4">
    <Field label="Cemetery Name" error={errors.name}>
      <Input
        name="name"
        placeholder="Enter name"
        value={formData.name}
        onChange={onChange}
        className={errors.name ? "border-rose-500" : ""}
      />
    </Field>
    <Field label="Status">
      <Select name="status" value={formData.status} onChange={onChange}>
        <option value="1">Active</option>
        <option value="0">Inactive</option>
      </Select>
    </Field>
  </form>
);

// ShedeForm section
import React, { useEffect, useState } from "react";
import { getCremationTypeData, getLCemetryLsit } from "../../utils/axios";
export const ShadeForm = ({ formData, onChange, errors, referenceData }) => {
  const [cemeteries, setCemeteries] = useState(referenceData?.cemeteries || []);
  const [cremationTypes, setCremationTypes] = useState(
    referenceData?.cremation_types || []
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (
      !referenceData ||
      !referenceData.cemeteries?.length ||
      !referenceData.cremation_types?.length
    ) {
      const fetchData = async () => {
        try {
          setLoading(true);
          const resCremationTypeData = await getCremationTypeData();
          const resCemetryList = await getLCemetryLsit();

          setCemeteries(resCemetryList?.data?.pothole_types || []);
          setCremationTypes(resCremationTypeData?.data?.data || []);
        } catch (error) {
          console.error("Error fetching data:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }
  }, [referenceData]);
  useEffect(() => {
    console.log("ShadeForm formData:", formData);
  }, [formData]);

  return (
    <form className="space-y-4">
      <Field label="Crematorium" error={errors.cemetery_id}>
        <Select
          name="cemetery_id"
          value={formData.cemetery_id || ""}
          onChange={onChange}
          className={errors.cemetery_id ? "border-rose-500" : ""}
        >
          <option value="">Select Crematorium</option>
          {cemeteries
            .filter((cemetery) => cemetery.status === 1)
            .map((cemetery) => (
              <option key={cemetery.id} value={cemetery.id}>
                {cemetery.title || cemetery.name}
              </option>
            ))}
        </Select>
      </Field>

      <Field label="Cremation Type" error={errors.shade_cremantion_type}>
        <Select
          name="shade_cremantion_type"
          value={formData.shade_cremantion_type || ""}
          onChange={onChange}
          className={errors.shade_cremantion_type ? "border-rose-500" : ""}
        >
          <option value="">Select Cremation Type</option>
          {cremationTypes
            .filter((type) => type.status === 1)
            .map((type) => (
              <option key={type.id} value={type.id}>
                {type.type_name}
              </option>
            ))}
        </Select>
      </Field>

      <Field label="Shed Name" error={errors.name}>
        <Input
          name="name"
          placeholder="Enter shed name"
          value={formData.name ?? ""}
          onChange={onChange}
          className={errors.name ? "border-rose-500" : ""}
        />
      </Field>

      <Field label="Status">
        <Select
          name="status"
          value={formData.status || "1"}
          onChange={onChange}
        >
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </Select>
      </Field>
    </form>
  );
};

// SlotForm section
export const SlotForm = ({
  formData,
  onChange,
  errors,
  referenceData,
  setSelectedShadeId,
}) => {
  const [cremationTypes, setCremationTypes] = useState(
    referenceData?.cremation_types || []
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!referenceData || !referenceData.cremation_types?.length) {
      const fetchData = async () => {
        try {
          setLoading(true);
          const resCremationTypeData = await getCremationTypeData();
          setCremationTypes(resCremationTypeData?.data?.data || []);
        } catch (error) {
          console.error("Error fetching cremation types:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }
  }, [referenceData]);

  return (
    <form className="space-y-4"> 
      <input
        type="hidden"
        name="shade_id"
        value={formData.shade_id || ""}
        onChange={onChange}
      />
      <input
        type="hidden"
        name="shade_id"
        value={formData.shade_id || ""}
        onChange={onChange}
      />

      <Field label="Slot Name" error={errors.name}>
        <Input
          name="name"
          placeholder="Enter slot name"
          value={formData.name || ""}
          onChange={onChange}
          className={errors.name ? "border-rose-500" : ""}
        />
      </Field>

      <Field label="Cremation Type" error={errors.shade_cremantion_type}>
        <Select
          name="shade_cremantion_type"
          value={formData.shade_cremantion_type || ""}
          onChange={onChange}
          className={errors.shade_cremantion_type ? "border-rose-500" : ""}
          disabled={loading}
        >
          <option value="">Select Cremation Type</option>
          {cremationTypes
            .filter((type) => type.status === 1)
            .map((type) => (
              <option key={type.id} value={type.id}>
                {type.type_name}
              </option>
            ))}
        </Select>
        {loading && (
          <span className="text-sm text-gray-500">
            Loading cremation types...
          </span>
        )}
      </Field>

      <Field label="Status">
        <Select
          name="status"
          value={formData.status || "1"}
          onChange={onChange}
        >
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </Select>
      </Field>
    </form>
  );
};
