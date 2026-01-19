import './App.css'
import {Container} from "@mui/material";
import ToolBar from "./components/ToolBar/ToolBar.tsx";
import {Routes, Route} from "react-router-dom";
import CaloriesCard from "./components/CaloriesCard/CaloriesCard.tsx";
import EditTracker from "./components/EditTracker/EditTracker.tsx";
import Form from "./components/Form/Form.tsx";
function App() {


    return (
        <>
            <ToolBar/>
            <main>
                <Container maxWidth='lg'>
                    <Routes>
                        <Route path='/' element={(<CaloriesCard/>)}/>
                        <Route path='/meals/:id/edit' element={(<EditTracker/>)}/>
                        <Route path='/meals/new' element={(<Form/>)}/>
                        <Route path='*' element={(<h1>Page not found</h1>)}/>
                    </Routes>
                </Container>
            </main>

        </>
    )
}

export default App
