import React, { useMemo, useState, useEffect } from "react";
import { MdAdminPanelSettings } from "react-icons/md";
import axiosClient from "../../utils/Interceptor";
import {
  CemeteryForm,
  CremationTypeForm,
  ShadeForm,
  SlotForm,
} from "./CremationForms";
import { ENDPOINT_CONFIG } from "./endPoints";
import {
  Card,
  ConfirmDialog,
  RowActions,
  SlideOver,
  StatusBadge,
  Table,
  Toolbar,
} from "./CommonFields";
import Heading from "../../components/Heading";

// Constants
const TABS = [
  { key: "cremation_types", label: "Cremation Types" },
  { key: "cemeteries", label: "Crematorium" },
  // { key: "shades", label: "Shades" },
  // { key: "slots", label: "Slots" },
];

export default function CrematoriumManagement() {
  const [activeTab, setActiveTab] = useState(TABS[0].key);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [slideOpen, setSlideOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({
    cremation_types: [],
    cemeteries: [],
    shades: [],
    slots: [],
  });
  const [referenceData, setReferenceData] = useState({
    cremation_types: [],
    cemeteries: [],
    shades: [],
    slots: [],
  });
  const [formData, setFormData] = useState({
    type_name: "",
    name: "",
    status: "1",
  });
  const [formErrors, setFormErrors] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionType, setActionType] = useState("");
  const [selectedCemeteryId, setSelectedCemeteryId] = useState(null);
  const [selectedShadeId, setSelectedShadeId] = useState(null);
  const [selectedCemeteryName, setSelectedCemeteryName] = useState("");
  const [selectedShadeName, setSelectedShadeName] = useState("");
  useEffect(() => {
    fetchReferenceData();
  }, []);

  useEffect(() => {
    if (activeTab === "shades" && selectedCemeteryId) {
      fetchShadesForCemetery(selectedCemeteryId);
    } else if (activeTab === "slots" && selectedShadeId) {
      fetchSlotsForShade(selectedShadeId);
    } else {
      fetchData();
    }
  }, [activeTab, selectedCemeteryId, selectedShadeId]);

  const fetchReferenceData = async () => {
    try {
      const [cremationTypesRes, cemeteriesRes, shadesRes, slotsRes] =
        await Promise.all([
          axiosClient.get(ENDPOINT_CONFIG.cremation_types.list),
          axiosClient.get(ENDPOINT_CONFIG.cemeteries.list),
          axiosClient.get("/shade"),
          axiosClient.get("/slot"),
        ]);

      const cremationTypesData =
        cremationTypesRes.data?.data?.data ||
        cremationTypesRes.data?.data ||
        cremationTypesRes.data ||
        [];
      const cemeteriesData =
        cemeteriesRes.data?.data?.data ||
        cemeteriesRes.data?.data ||
        cemeteriesRes.data ||
        [];
      const shadesData =
        shadesRes.data?.data?.data ||
        shadesRes.data?.data ||
        shadesRes.data ||
        [];
      const slotsData =
        slotsRes.data?.data?.data || slotsRes.data?.data || slotsRes.data || [];

      setReferenceData({
        cremation_types: Array.isArray(cremationTypesData)
          ? cremationTypesData
          : [],
        cemeteries: Array.isArray(cemeteriesData) ? cemeteriesData : [],
        shades: Array.isArray(shadesData) ? shadesData : [],
        slots: Array.isArray(slotsData) ? slotsData : [],
      });
    } catch (error) {
      console.error("Error fetching reference data:", error);
    }
  };

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const config = ENDPOINT_CONFIG[activeTab];

      let url;
      if (activeTab === "shades" && selectedCemeteryId) {
        // Use the dynamic endpoint for shades with cemetery ID
        url = config.list(selectedCemeteryId);
      } else if (activeTab === "slots" && selectedShadeId) {
        // Use the dynamic endpoint for slots with shade ID
        url = config.list(selectedShadeId);
      } else {
        url = config.list;
      }

      const response = await axiosClient.get(url);

      let responseData = [];

      if (activeTab === "cemeteries") {
        responseData = response.data?.data?.pothole_types || [];
      } else {
        if (
          response.data &&
          response.data.data &&
          Array.isArray(response.data.data.data)
        ) {
          responseData = response.data.data.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          responseData = response.data.data;
        } else if (Array.isArray(response.data)) {
          responseData = response.data;
        }
      }

      setData((prev) => ({
        ...prev,
        [activeTab]: Array.isArray(responseData) ? responseData : [],
      }));
    } catch (error) {
      console.error(`Error fetching ${activeTab}:`, error);
      setData((prev) => ({
        ...prev,
        [activeTab]: [],
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const fetchShadesForCemetery = async (cemeteryId) => {
    try {
      setIsLoading(true);
      const response = await axiosClient.get(`/shade/${cemeteryId}/shades`);

      let responseData = [];
      if (
        response.data &&
        response.data.data &&
        Array.isArray(response.data.data.data)
      ) {
        responseData = response.data.data.data;
      } else if (response.data && Array.isArray(response.data.data)) {
        responseData = response.data.data;
      } else if (Array.isArray(response.data)) {
        responseData = response.data;
      }

      setData((prev) => ({
        ...prev,
        shades: Array.isArray(responseData) ? responseData : [],
      }));
    } catch (error) {
      console.error("Error fetching shades for cemetery:", error);
      setData((prev) => ({
        ...prev,
        shades: [],
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const fetchSlotsForShade = async (shadeId) => {
    try {
      setIsLoading(true);
      const response = await axiosClient.get(`/slot/${shadeId}/slots`);

      let responseData = [];
      if (
        response.data &&
        response.data.data &&
        Array.isArray(response.data.data.data)
      ) {
        responseData = response.data.data.data;
      } else if (response.data && Array.isArray(response.data.data)) {
        responseData = response.data.data;
      } else if (Array.isArray(response.data)) {
        responseData = response.data;
      }

      setData((prev) => ({
        ...prev,
        slots: Array.isArray(responseData) ? responseData : [],
      }));
    } catch (error) {
      console.error("Error fetching slots for shade:", error);
      setData((prev) => ({
        ...prev,
        slots: [],
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const filteredRows = useMemo(() => {
    const rows = data[activeTab] || [];
    const byStatus =
      status === "all" ? rows : rows.filter((r) => `${r.status}` === status);

    if (!search.trim()) return byStatus;

    return byStatus.filter((r) =>
      Object.values(r).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [activeTab, data, status, search]);

  const columns = useMemo(() => {
    const common = [
      {
        key: "status",
        label: "Status",
        render: (r) => <StatusBadge value={r.status} />,
      },
      {
        key: "actions",
        label: "Actions",
        render: (row) => (
          <RowActions
            onEdit={() => {
              setSelectedItem(row);
              setActionType("edit");
              const config = ENDPOINT_CONFIG[activeTab];

              if (activeTab === "cremation_types") {
                setFormData({
                  type_name: row.type_name,
                  status: row.status.toString(),
                });
              } else if (activeTab === "cemeteries") {
                setFormData({
                  name: row.name || row.title,
                  status: row.status.toString(),
                });
              } else if (activeTab === "shades") {
                setFormData({
                  name: row.name || row.title,
                  cemetery_id: row.cemetery_id,
                  shade_cremantion_type: row.shade_cremantion_type,
                  status: row.status.toString(),
                });
              } else if (activeTab === "slots") {
                setFormData({
                  name: row.name,
                  shade_id: row.shade_id,
                  cremantion_type:
                    row.cremantion_type || row.shade_cremantion_type,
                  status: row.status.toString(),
                });
              }
              setSlideOpen(true);
            }}
            onDelete={() => {
              setSelectedItem(row);
              setConfirmOpen(true);
            }}
            onSheds={() => {
              setSelectedItem(row);
              setSelectedCemeteryId(row.id);
              setSelectedCemeteryName(
                row.name || row.title || `Crematorium #${row.id}`
              );
              setActionType("sheds");
              setFormData({
                name: "",
                cemetery_id: row.id,
                shade_cremantion_type: "",
                status: "1",
              });
              setActiveTab("shades");
              // setSlideOpen(true);
            }}
            onSlots={() => {
              setSelectedItem(row);
              console.log("slotId", row.id);
              setSelectedShadeId(row.id);
              setSelectedShadeName(row.name || row.title || `Shade #${row.id}`);
              setActionType("slots");
              setFormData({
                name: "",
                shade_id: row.id,
                // shade_cremantion_type: row.shade_cremantion_type || "",
                cremantion_type:
                  row.cremantion_type || row.shade_cremantion_type || "",
                status: "1",
              });
              setActiveTab("slots");
            }}
            showShedsSlotButtons={activeTab === "cemeteries"}
            showSlotsButton={activeTab === "shades"}
          />
        ),
      },
    ];

    const baseColumns = {
      cremation_types: [
        { key: "id", label: "#" },
        { key: "type_name", label: "Type Name" },
      ],
      cemeteries: [
        { key: "id", label: "#" },
        { key: "title", label: "Name" },
      ],
      shades: [
        {
          key: "id",
          label: "#",
          // render: (row) => {
          //   const rowIndex = filteredRows.findIndex((r) => r.id === row.id);
          //   return rowIndex !== -1 ? rowIndex + 1 : "N/A";
          // },
        },
        { key: "name", label: "Shed Name" },

        // {
        //   key: "cemetery_id",
        //   label: "Cemetery",
        //   render: (row) => {
        //     const cemetery = referenceData.cemeteries.find(
        //       (c) => c.id === row.cemetery_id
        //     );
        //     return cemetery ? cemetery.name : row.cemetery_id;
        //   },
        // },

        {
          key: "shade_cremantion_type",
          label: "Cremation Type",
          render: (row) => {
            const typeMap = {
              1: "Electric",
              2: "Gas",
              3: "Electric+Gas",
              4: "APC Wood",
              5: "N/A",
            };

            if (typeMap[row.shade_cremantion_type]) {
              return typeMap[row.shade_cremantion_type];
            }

            const type = referenceData.cremation_types.find(
              (t) => t.id === row.shade_cremantion_type
            );

            return type ? type.title : row.shade_cremantion_type;
          },
        },
      ],
      slots: [
        {
          key: "id",
          label: "#",
          // render: (row) => {
          //   const rowIndex = filteredRows.findIndex((r) => r.id === row.id);
          //   return rowIndex !== -1 ? rowIndex + 1 : "N/A";
          // },
        },
        { key: "name", label: "Slot Name" },
        {
          key: "shade_id",
          label: "Shede",
          render: (row) => {
            const shade = referenceData.shades.find(
              (s) => s.id === row.shade_id
            );
            return shade ? shade.name : row.shade_id;
          },
        },
        {
          key: "cremantion_type",
          label: "Cremation Type",
          render: (row) => {
            const typeMap = {
              1: "Electric",
              2: "Gas",
              3: "Electric+Gas",
              4: "APC Wood",
              5: "N/A",
            };

            if (typeMap[row.cremantion_type]) {
              return typeMap[row.cremantion_type];
            }

            const type = referenceData.cremation_types.find(
              (t) => t.id === row.cremantion_type
            );

            return type ? type.title : row.cremantion_type;
          },
        },
      ],
    };

    return [...(baseColumns[activeTab] || []), ...common];
  }, [activeTab, referenceData]);

  const getFormTitle = () => {
    if (actionType === "sheds") {
      const cemeteryName =
        selectedItem?.name || selectedItem?.title || "Crematorium";
      return `Add Shade to ${cemeteryName}`;
    }
    if (actionType === "slots") {
      const shadeName = selectedItem?.name || selectedItem?.title || "Shade";
      return `Add Slot to ${shadeName}`;
    }
    return `${selectedItem ? "Edit" : "Create"} ${
      TABS.find((tab) => tab.key === activeTab)?.label || "Item"
    }`;
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value || "",
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (actionType === "sheds") {
      if (!formData.name.trim()) errors.name = "Shed name is required";
      if (!formData.shade_cremantion_type)
        errors.shade_cremantion_type = "Cremation Type is required";
    } else if (actionType === "slots") {
      if (!formData.name.trim()) errors.name = "Slot name is required";
      if (!formData.shade_cremantion_type)
        errors.shade_cremantion_type = "Cremation Type is required";
    } else if (activeTab === "cremation_types" && !formData.type_name.trim()) {
      errors.type_name = "Type name is required";
    } else if (activeTab === "cemeteries" && !formData.name.trim()) {
      errors.name = "Crematorium name is required";
    } else if (activeTab === "shades") {
      if (!formData.name.trim()) errors.name = "Shed name is required";
      if (!formData.cemetery_id) errors.cemetery_id = "Crematorium is required";
      if (!formData.shade_cremantion_type)
        errors.shade_cremantion_type = "Cremation Type is required";
    } else if (activeTab === "slots") {
      if (!formData.name.trim()) errors.name = "Slot name is required";
      if (!formData.shade_id) errors.shade_id = "Shade is required";
      if (!formData.shade_cremantion_type)
        errors.shade_cremantion_type = "Cremation Type is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSaving(true);

    try {
      let config;
      let payload;
      let url;
      let method;

      if (actionType === "sheds") {
        config = ENDPOINT_CONFIG.shades;
        payload = {
          ...formData,
          status: parseInt(formData.status),
          cemetery_id: selectedItem.id,
        };
        url = config.create;
        method = "post";
      } else if (actionType === "slots") {
        config = ENDPOINT_CONFIG.slots;
        payload = {
          ...formData,
          status: parseInt(formData.status),
          shade_id: selectedItem.id,
        };
        url = config.create;
        method = "post";
      } else {
        config = ENDPOINT_CONFIG[activeTab];
        payload = { ...formData, status: parseInt(formData.status) };
        url = selectedItem ? config.update(selectedItem.id) : config.create;
        method = selectedItem ? "put" : "post";
      }

      await axiosClient[method](url, payload);
      setSlideOpen(false);
      setSelectedItem(null);
      setActionType("");
      setFormData({
        type_name: "",
        status: "1",
      });
      setFormErrors({});

      // Refresh the data
      if (activeTab === "shades" && selectedCemeteryId) {
        fetchShadesForCemetery(selectedCemeteryId);
      } else if (activeTab === "slots" && selectedShadeId) {
        fetchSlotsForShade(selectedShadeId);
      } else {
        fetchData();
      }

      if (actionType === "sheds" || actionType === "slots") {
        fetchReferenceData();
      }
    } catch (error) {
      console.error("Error saving data:", error);
      if (error.response?.data?.errors) {
        setFormErrors(error.response.data.errors);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      const config = ENDPOINT_CONFIG[activeTab];
      await axiosClient.delete(config.delete(selectedItem.id));
      setConfirmOpen(false);
      setSelectedItem(null);

      // Refresh the data
      if (activeTab === "shades" && selectedCemeteryId) {
        fetchShadesForCemetery(selectedCemeteryId);
      } else if (activeTab === "slots" && selectedShadeId) {
        fetchSlotsForShade(selectedShadeId);
      } else {
        fetchData();
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleAddNew = () => {
    setSelectedItem(null);
    setActionType("");
    if (activeTab === "cremation_types") {
      setFormData({
        type_name: "",
        status: "1",
      });
    } else if (activeTab === "cemeteries") {
      setFormData({
        name: "",
        status: "1",
      });
    } else if (activeTab === "shades") {
      setFormData({
        name: "",
        cemetery_id: selectedCemeteryId || "",
        shade_cremantion_type: "",
        status: "1",
      });
    } else if (activeTab === "slots") {
      setFormData({
        name: "",
        shade_id: selectedShadeId || "",
        shade_cremantion_type: "",
        cemetery_id: selectedCemeteryId || "",
        status: "1",
      });
    }
    setFormErrors({});
    setSlideOpen(true);
  };

  const getItemName = () => {
    if (!selectedItem) return "";
    const config = ENDPOINT_CONFIG[activeTab];
    return (
      selectedItem[config.nameField] || `Item #${selectedItem[config.idField]}`
    );
  };

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    setSelectedCemeteryId(null);
    setSelectedShadeId(null);
  };
  return (
    <>
      <main className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-sm p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <Heading
            title="Crematorium Management"
            description="View and manage all crematorium bookings"
            icon={<MdAdminPanelSettings />}
            bgColor="bg-green-100"
            textColor="text-green-600"
          />
        </div>

        <Card>
          <div className="px-4 sm:px-6 pt-4">
            <nav className="flex gap-4 overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => handleTabChange(tab.key)}
                  className={`px-4 py-2 rounded-sm text-md font-medium border ${
                    activeTab === tab.key
                      ? "bg-greenGradient text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-4 sm:p-6">
            <Toolbar
              subtitle={` ${
                TABS.find((tab) => tab.key === activeTab)?.label || ""
              }${
                selectedCemeteryId
                  ? `#${selectedCemeteryName}`
                  : selectedShadeId
                  ? ` ${selectedShadeName}`
                  : ""
              }`}
              search={search}
              setSearch={setSearch}
              status={status}
              setStatus={setStatus}
              onAdd={handleAddNew}
            />

            <div className="mt-4">
              <Table
                columns={columns}
                rows={filteredRows}
                isLoading={isLoading}
              />
            </div>

            <p className="text-xs text-gray-400 mt-3">
              Showing {filteredRows.length} of {(data[activeTab] || []).length}{" "}
              items
            </p>
          </div>
        </Card>
      </main>

      <SlideOver
        open={slideOpen}
        onClose={() => {
          setSlideOpen(false);
          setSelectedItem(null);
          setActionType("");
          setFormErrors({});
        }}
        title={getFormTitle()}
        onSave={handleSave}
        isSaving={isSaving}
      >
        {actionType === "sheds" && (
          <ShadeForm
            formData={formData}
            onChange={handleFormChange}
            errors={formErrors}
            referenceData={referenceData}
            cemeteryId={selectedItem?.id}
          />
        )}
        {actionType === "slots" && (
          <SlotForm
            formData={formData}
            onChange={handleFormChange}
            errors={formErrors}
            referenceData={referenceData}
            shadeId={selectedItem?.id}
          />
        )}
        {(actionType === "edit" || actionType === "") &&
          activeTab === "cremation_types" && (
            <CremationTypeForm
              formData={formData}
              onChange={handleFormChange}
              errors={formErrors}
            />
          )}
        {(actionType === "edit" || actionType === "") &&
          activeTab === "cemeteries" && (
            <CemeteryForm
              formData={formData}
              onChange={handleFormChange}
              errors={formErrors}
            />
          )}
        {(actionType === "edit" || actionType === "") &&
          activeTab === "shades" && (
            <ShadeForm
              formData={formData}
              onChange={handleFormChange}
              errors={formErrors}
              referenceData={referenceData}
            />
          )}
        {(actionType === "edit" || actionType === "") &&
          activeTab === "slots" && (
            <SlotForm
              formData={formData}
              onChange={handleFormChange}
              errors={formErrors}
              referenceData={referenceData}
            />
          )}
      </SlideOver>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
          setSelectedItem(null);
        }}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
        itemName={getItemName()}
      />
    </>
  );
}
