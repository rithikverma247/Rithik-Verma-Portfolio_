import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import ListItemText from '@mui/material/ListItemText';
import CloseIcon from '@mui/icons-material/Close';
import Link from 'next/link';

interface MenuDrawerProps {
    open: boolean;
    handleClose: () => void;
}

const MenuDrawer: React.FC<MenuDrawerProps> = ({ open, handleClose }) => {
    const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false);

    const list = () => (
        <Box
            role="presentation"
            sx={{ width: '100%', bgcolor: 'black', color: 'white', height: '100%' }}  // Set full width and black background
        >
            <div className='w-full flex items-center justify-end p-4 py-6'>
                <CloseIcon sx={{ cursor: 'pointer', color: '#FFFFFF', fontSize: '40px' }} onClick={handleClose} />
            </div>
            <div className='w-full flex flex-col items-start h-[80vh] gap-8 justify-end px-10'>
                <Link
                    href='/about'
                    onClick={() => {
                        handleClose();
                    }}
                    className=' text-5xl font-bold text-white hover:text-[#646b73]'
                >
                    About me
                </Link>
                <Link
                    href='/work'
                    onClick={() => {
                        handleClose();
                    }}
                    className=' whitespace-nowrap     text-5xl font-bold text-white hover:text-[#646b73]'
                >
                    Work <span className="align-super text-xs">(6)</span>
                </Link>
                <Link
                    href='/about'
                    className=' text-5xl font-bold text-white hover:text-[#646b73]'
                >
                    Contact
                </Link>
                <Link
                    href='/about'
                    className=' text-5xl font-bold text-white hover:text-[#646b73]'
                >
                    Skills
                </Link>
            </div>
        </Box>
    );

    return (
        <div>
            {/* <Button onClick={toggleDrawer(true)}>Open Right Drawer</Button> */}
            <Drawer
                anchor="right"
                open={open}
                onClose={handleClose}
                PaperProps={{
                    sx: {
                        width: '100%',
                        height: '100vh',
                        overflow: "hidden"
                    },
                }}
            >
                {list()}
            </Drawer>
        </div>
    );
};

export default MenuDrawer;
