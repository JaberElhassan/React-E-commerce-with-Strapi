import { Box, Button, Container, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useId, useState } from "react";

import MenuIcon from "@mui/icons-material/Menu";
import WindowIcon from "@mui/icons-material/Window";
import KeyboardArrowRightOutlined from "@mui/icons-material/KeyboardArrowRightOutlined";

import { Close, ExpandMore, StackedBarChartRounded } from '@mui/icons-material';

import {
  ElectricBikeOutlined, SportsEsportsOutlined,
  MenuBookOutlined, LaptopChromebookOutlined,
} from '@mui/icons-material';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import Links from "./Links";




const Header3 = () => {

  const id = useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  // @ts-ignore
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const theme = useTheme();


  const [state, setState] = useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  // @ts-ignore
  const toggleDrawer = (anchor, open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  return (
    <Container sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 5 }}>

      <Box>
        <Button
          id={buttonId}
          aria-controls={open ? menuId : undefined}
          aria-haspopup="true"
          aria-expanded={open}
          onClick={handleClick}
          sx={{
            width: 222,
            // @ts-ignore
            bgcolor: theme.palette.myColor.main,
            color: theme.palette.text.secondary
          }}
        >
          <WindowIcon />
          <Typography sx={{
            padding: '0',
            textTransform: 'capitalize',
            mx: 1,
          }}>
            Categories
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <KeyboardArrowRightOutlined />
        </Button>

        <Menu
          id={menuId}
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            list: {
              'aria-labelledby': buttonId,
            },
          }}
          sx={{
            '.MuiPaper-root': {
              width: 220,
              // @ts-ignore
              bgcolor: theme.palette.myColor.main,

            }
          }}
        >
          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <ElectricBikeOutlined fontSize="small" />
            </ListItemIcon>
            <ListItemText>Bikes</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <LaptopChromebookOutlined fontSize="small" />
            </ListItemIcon>
            <ListItemText>Electronics</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <MenuBookOutlined fontSize="small" />
            </ListItemIcon>
            <ListItemText>Books</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleClose}>
            <ListItemIcon>
              <SportsEsportsOutlined fontSize="small" />
            </ListItemIcon>
            <ListItemText>Games</ListItemText>
          </MenuItem>
        </Menu>
      </Box>

      {useMediaQuery('(min-width:1200px)') && (
        <Stack spacing={4} direction= {"row"} >
          <Links title={"Home"} />
          <Links title={"Mega Menu"} />
          <Links title={"Full Screen Menu"} />
          <Links title={"Pages"} />
          <Links title={"User Account"} />
          <Links title={"Vendor Account"} />
        </Stack>
      )}



      {useMediaQuery('(max-width:1200px)') && (<IconButton onClick={toggleDrawer("top", true)}>
        <MenuIcon />
      </IconButton>)}


      <Drawer
        anchor={"top"}
        open={state["top"]}
        onClose={toggleDrawer("top", false)}
        sx={{ '.MuiPaper-root.css-k1yagv-MuiPaper-root-MuiDrawer-paper': { height: '100%', } }}
      >

        <Box sx={{ width: 444, mx: 'auto', mt: 6, position: 'relative', pt: 10, }}>
          <IconButton sx={{ ':hover': { color: 'red', rotate: '180deg', transition: '0.3s' }, position: 'absolute', top: 0, right: 10, }}
            onClick={toggleDrawer("top", false)} >
            <Close />
          </IconButton>


          {[{ mainLink: "Home", subLink: ["Link 1", "Link 2", "Link 3"] },
          { mainLink: "Mega menu", subLink: ["Link 1", "Link 2", "Link 3"] },
          { mainLink: "full screen menu", subLink: ["Link 1", "Link 2", "Link 3"] },
          { mainLink: "pages", subLink: ["Link 1", "Link 2", "Link 3"] },
          { mainLink: "user account", subLink: ["Link 1", "Link 2", "Link 3"] },
          { mainLink: "vendor account", subLink: ["Link 1", "Link 2", "Link 3"] },
          ].map((item) => {
            return (
              <Accordion key={item.mainLink} elevation={0} sx={{ bgcolor: 'initial' }}>
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  aria-controls={`${id}-panel1-content`}
                  id={`${id}-panel1-header`}
                >
                  <Typography component="span">{item.mainLink}</Typography>
                </AccordionSummary>

                <List sx={{ py: '0px', my: '0px' }}>
                  {item.subLink.map((link) => {
                    return (
                      <ListItem key={link} sx={{ py: 0, my: 0 }}>
                        <ListItemButton>
                          <ListItemText primary={link} />
                        </ListItemButton>
                      </ListItem>
                    )
                  })}
                </List>

              </Accordion>
            );
          })}
        </Box>

      </Drawer>

    </Container>
  );
}

export default Header3;
