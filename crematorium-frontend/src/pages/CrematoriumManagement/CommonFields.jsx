import { FaPlus } from "react-icons/fa";
import { FaCheckToSlot } from "react-icons/fa6";
import { FiEdit2, FiSearch, FiTrash2, FiX } from "react-icons/fi";
import { IoMdHome } from "react-icons/io";
import Loader from "../../common/Loader";

// Field section
export const Field = ({ label, children, error }) => (
  <div>
    <label className="block text-sm font-medium">{label}</label>
    <div className="mt-1">{children}</div>
    {error && <p className="mt-1 text-sm text-rose-600">{error}</p>}
  </div>
);

// Input section
export const Input = (props) => (
  <input
    {...props}
    value={props.value ?? ""} 
    className={`w-full rounded-sm border px-3 py-2 text-sm focus:ring-2 focus:ring-green-300 shadow-sm outline-0 ${
      props.className || ""
    }`}
  />
);
// Select section
export const Select = (props) => (
  <select
    {...props}
    className={`w-full rounded-sm border px-3 pr-9 py-2 text-sm focus:ring-2 focus:ring-green-300 shadow-sm ${
      props.className || ""
    }`}
  >
    {props.children}
  </select>
);

// RowActions section
export const RowActions = ({
  onEdit,
  onDelete,
  onSheds,
  onSlots,
  showShedsSlotButtons,
  showSlotsButton,
}) => (
  <div className="flex items-center gap-3">
    <button
      onClick={onEdit}
      className="inline-flex items-center gap-1 px-4 py-2 rounded-md border text-gray-700 hover:bg-gray-50 text-md"
    >
      <FiEdit2 /> Edit
    </button>
    <button
      onClick={onDelete}
      className="inline-flex items-center gap-1 px-4 py-2 rounded-md border text-rose-600 hover:bg-rose-50 text-md"
    >
      <FiTrash2 /> Delete
    </button>

    {showShedsSlotButtons && (
      <button
        onClick={onSheds}
        className="inline-flex items-center gap-1 px-4 py-2 rounded-md border text-blue-600 hover:bg-blue-50 text-md"
      >
        <IoMdHome /> Sheds
      </button>
    )}

    {showSlotsButton && (
      <button
        onClick={onSlots}
        className="inline-flex items-center gap-1 px-4 py-2 rounded-md border text-purple-600 hover:bg-purple-50 text-md"
      >
        <FaCheckToSlot /> Slots
      </button>
    )}
  </div>
);

// StatusBadg section
export const StatusBadge = ({ value }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-md font-medium border ${
      value === 1
        ? "bg-green-50 text-green-700 border-green-200"
        : "bg-rose-50 text-rose-700 border-rose-200"
    }`}
  >
    {value === 1 ? "Active" : "Inactive"}
  </span>
);

// Toolbar section
export const Toolbar = ({
  search,
  setSearch,
  status,
  setStatus,
  onAdd,
  subtitle,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <h2 className="text-xl font-semibold text-gray-900">{subtitle}</h2>

    <div className="flex items-center gap-2 w-full sm:w-auto">
      <div className="relative w-full sm:w-72">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full rounded-sm border border-gray-200 pl-10 pr-3 py-2 text-sm focus:ring-2 focus:ring-green-300 shadow-sm outline-0"
        />
      </div>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-sm border border-gray-200 pl-3 pr-9 py-2 text-sm focus:ring-2 focus:ring-green-300 shadow-sm outline-0"
      >
        <option value="all">All Status</option>
        <option value="1">Active</option>
        <option value="0">Inactive</option>
      </select>

      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 rounded-sm bg-primaryGradient text-white px-6 py-2 text-sm font-medium shadow-sm hover:bg-blue-900"
      >
        Add <FaPlus />
      </button>
    </div>
  </div>
);

// Card section
export const Card = ({ children }) => (
  <div className="rounded-sm bg-white shadow-sm border border-gray-100">
    {children}
  </div>
);

// Table section
export const Table = ({ columns, rows, isLoading }) => (
  <div className="overflow-x-auto rounded-sm border border-gray-100">
    <table className="min-w-full text-sm">
      <thead className="bg-gray-50">
        <tr>
          {columns.map((c) => (
            <th
              key={c.key}
              className="text-left font-semibold text-gray-700 px-4 py-3"
            >
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {isLoading ? (
          <tr>
            <td
              colSpan={columns.length}
              className="px-4 py-10 text-center text-gray-500"
            >
              <div className="p-6 text-center text-gray-500">
                <Loader size="w-8 h-8" color="border-t-blue-900" />
              </div>
            </td>
          </tr>
        ) : rows.length === 0 ? (
          <tr>
            <td
              colSpan={columns.length}
              className="px-4 py-10 text-center text-gray-500"
            >
              No data
            </td>
          </tr>
        ) : (
          rows.map((row, i) => (
            <tr key={i} className="odd:bg-white even:bg-gray-50">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-gray-800">
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

// SlideOver section
export const SlideOver = ({
  open,
  title,
  onClose,
  children,
  onSave,
  isSaving,
}) => (
  <div className={`${open ? "fixed" : "hidden"} inset-0 z-50`}>
    <div className="absolute inset-0 bg-black/30" onClick={onClose} />
    <div className="absolute right-0 top-0 h-full w-full sm:w-[480px] bg-white shadow-2xl border-l">
      <div className="flex items-center justify-between px-5 py-4 border-b">
        <h3 className="text-lg font-semibold">{title}</h3>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
          <FiX />
        </button>
      </div>
      <div className="p-5 overflow-y-auto h-[calc(100%-4rem)]">
        {children}
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-sm border hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            disabled={isSaving}
            className="px-4 py-2 text-sm rounded-sm bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-400"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

// ConfirmDialog section
export const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  isDeleting,
  itemName,
}) => (
  <div className={`${open ? "fixed" : "hidden"} inset-0 z-50`}>
    <div className="absolute inset-0 bg-black/30" onClick={onClose} />
    <div className="absolute inset-0 flex items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-lg bg-white shadow-xl border">
        <div className="p-5">
          <h3 className="font-semibold text-2xl">Are you sure?</h3>
          {/* <p className="mt-1 text-sm text-gray-600">
            This will delete <span className="font-medium">"{itemName}"</span>.
          </p> */}
          <div className="mt-5 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-sm border hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isDeleting}
              className="px-4 py-2 text-sm rounded-sm bg-rose-600 text-white hover:bg-rose-700 disabled:bg-gray-400"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);
