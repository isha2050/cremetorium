// App.jsx
import { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import PrivateRoute from "./constants/PrivateRoute";
import Login from "./components/UserLogin";
import { routePath } from "./constants/routePath";
import { ToastContainer } from "react-toastify";
import CrematoriumManagement from "./pages/CrematoriumManagement/CrematoriumManagement";
import Header from "./common/Heder";
import AddUser from "./pages/AddUser/AddUser";
import Reports from "./pages/Reports/Reports";
import CrematoriumTable from "./pages/Reports/Reports";
import UserManagement from "./pages/AddUser/UserManagement";

const CrematoriumBooking = lazy(() =>
  import("./pages/CrematoriumAvailability/CrematoriumAvailability")
);
const BookingDashboard = lazy(() =>
  import("./pages/BookingManagement/BookingDashboard")
);
const ReleaseSlot = lazy(() => import("./pages/ReleaseSlot/ReleaseSlot"));
const LoadingFallback = () => (
  <div>{/* <Loader size="w-8 h-8" color="border-t-green-500" /> */}</div>
);

function App() {
  const location = useLocation();

  return (
    <>
      <ToastContainer />
      {location.pathname !== "/" && <Header />}
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* <Route path={routePath.ROOT} element={<UserManagement />} /> */}
          <Route path={routePath.ROOT} element={<Login />} />
          <Route
            path={routePath.CREMATORIUM_MANAGEMENT}
            element={<CrematoriumManagement />}
          />

          <Route
            path={routePath.CREMATORIUM_AVAILABILITY}
            element={<CrematoriumBooking />}
          />

          <Route
            path={routePath.RELEASE_SLOT}
            element={
              <PrivateRoute element={<ReleaseSlot />} allowedRoles={[1, 2]} />
            }
          />
          <Route
            path={routePath.REPORTS}
            element={
              <PrivateRoute element={<CrematoriumTable />} allowedRoles={[1]} />
            }
          />
          <Route
            path={routePath.BOOKING_MANAGEMENT}
            element={
              <PrivateRoute element={<BookingDashboard />} allowedRoles={[1]} />
            }
          />

          <Route
            path={routePath.CREMATORIUM_MANAGEMENT}
            element={
              <PrivateRoute
                element={<CrematoriumManagement />}
                allowedRoles={[4]}
              />
            }
          />
          <Route
            path={routePath.USER_MANAGEMENT}
            element={<PrivateRoute element={<UserManagement />} allowedRoles={[4]} />}
          />
          <Route
            path={routePath.ADD_USER}
            element={<PrivateRoute element={<AddUser />} allowedRoles={[4]} />}
          />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
