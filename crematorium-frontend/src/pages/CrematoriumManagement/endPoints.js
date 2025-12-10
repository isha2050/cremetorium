export const ENDPOINT_CONFIG = {
    cremation_types: {
        list: "cremantionType/cremantion-types",
        create: "cremantionType",
        update: (id) => `cremantionType/${id}`,
        delete: (id) => `cremantionType/${id}`,
        idField: "id",
        nameField: "type_name",
    },
    cemeteries: {
        list: "/cemetry",
        create: "/cemetry",
        update: (id) => `/cemetry/${id}`,
        delete: (id) => `/cemetry/${id}`,
        idField: "id",
        nameField: "name",
    },
    shades: {
        list: (cemeteryId) => `/shade/${cemeteryId}/shades`,
        create: "/shade",
        update: (id) => `/shade/${id}`,
        delete: (id) => `/shade/${id}`,
        idField: "id",
        nameField: "name",
    },
    slots: {
        list: (shadeId) => `/slot/${shadeId}/slots`,
        create: "/slot",
        update: (id) => `/slot/${id}`,
        delete: (id) => `/slot/${id}`,
        idField: "id",
        nameField: "name",
    },
};



