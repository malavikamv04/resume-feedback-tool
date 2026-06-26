import {BrowserRouter,Routes,Route}
from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UploadResume from "./pages/UploadResume";
import Profile from "./pages/Profile";
import History from "./pages/History";
import ResumeResult from "./pages/ResumeResult";

import ProtectedRoute
from "./components/ProtectedRoute";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>

<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}
/>

<Route
path="/upload"
element={
<ProtectedRoute>
<UploadResume/>
</ProtectedRoute>
}
/>

<Route
path="/profile"
element={
<ProtectedRoute>
<Profile/>
</ProtectedRoute>
}
/>

<Route
path="/history"
element={
<ProtectedRoute>
<History/>
</ProtectedRoute>
}
/>

<Route
  path="/result"
  element={
    <ProtectedRoute>
      <ResumeResult />
    </ProtectedRoute>
  }
/>

</Routes>

</BrowserRouter>

)

}

export default App;