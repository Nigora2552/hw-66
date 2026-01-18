import { Button } from "@mui/material";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import {NavLink} from 'react-router-dom'

const ToolBar = () => {
    return (
        <Box sx={{ flexGrow: 1, marginBottom: '30px' }}>
            <AppBar position="static">
                <Toolbar variant="dense">
                    <Button  color="inherit" component={NavLink} to='/' sx={{textDecoration: 'none'}}>
                       Calories tracker
                    </Button>
                </Toolbar>
            </AppBar>
        </Box>
    );
};

export default ToolBar;