import './App.css'
import { Suspense, lazy } from "react";

const TableData = lazy(()=> import("./components/TableData.jsx"));

function App() {
  

  return (
    <>
      <Suspense fallback={<p>Loading table...</p>}>
        <TableData />
      </Suspense>
    </>
  )
}

export default App
