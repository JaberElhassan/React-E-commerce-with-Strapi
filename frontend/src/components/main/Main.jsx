import { Box, Button, Card, CardActions, CardContent, CardMedia, Container, Dialog, IconButton, Rating, Stack, ToggleButton, ToggleButtonGroup, Typography, useTheme } from "@mui/material";
import { useState } from "react";

import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';

import { Close } from "@mui/icons-material";
import ProductDetails from "./ProductDetails";



import { useGetproductByNameQuery } from "../../Redux/product";


const Main = () => {


    // @ts-ignore
    const handleAlignment = (event, newValue) => {
        setmyData(newValue);
    };

    const theme = useTheme();


    const [open, setOpen] = useState(false);
    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };





    const allProductsAPI = "products?populate=*"
    const menCategoryAPI = "products?populate=*&filters[productCategory][$eq]=men"
    const womenCategoryAPI = "products?populate=*&filters[productCategory][$eq]=women"
    const [myData, setmyData] = useState(allProductsAPI)



    const { data, error, isLoading } = useGetproductByNameQuery(myData)


    console.log(data)


    if (data) {
        return (
            <Container sx={{ py: 9 }}>

                <Stack direction={'row'}
                    sx={{
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 3,
                    }}>
                    <Box>
                        <Typography variant="h6">
                            Selected Products
                        </Typography>
                        <Typography variant="body1"
                            sx={{ fontWeight: 300 }}>
                            All our new arrivals in a exclusive brand selection
                        </Typography>
                    </Box>

                    <ToggleButtonGroup
                        color="error"
                        value={myData}
                        exclusive
                        onChange={handleAlignment}
                        aria-label="text alignment"
                        sx={{
                            '.Mui-selected': {
                                border: '1px solid rgba(233, 69, 96, 0.5) !important',
                                color: '#e94560 !important',
                                backgroundColor: 'initial !important'
                            },
                        }}
                    >
                        <ToggleButton className="myButton" value={allProductsAPI} aria-label="left aligned"
                            sx={{ color: theme.palette.text.primary }}>
                            All Products
                        </ToggleButton>
                        <ToggleButton className="myButton" value={menCategoryAPI} aria-label="centered"
                            sx={{ color: theme.palette.text.primary, mx: '16px !important' }}>
                            Men category
                        </ToggleButton>
                        <ToggleButton className="myButton" value={womenCategoryAPI} aria-label="right aligned"
                            sx={{ color: theme.palette.text.primary }}>
                            Women Category
                        </ToggleButton>
                    </ToggleButtonGroup>
                </Stack>

                <Stack direction='row'
                    sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    {data.data.map((
                        // @ts-ignore
                        item) => {
                        return (
                            <Card key={item} sx={{
                                maxWidth: 333, mt: 6,
                                ":hover .MuiCardMedia-root": { rotate: '1deg', scale: '1.1', transition: '0.35s' }
                            }}>
                                <CardMedia
                                    sx={{ height: 277 }}
                                    // @ts-ignore
                                    image={`${item.productImg[0].url}`}
                                    title="green iguana"
                                />
                                <CardContent>
                                    <Stack direction={'row'}
                                        sx={{
                                            alignItems: 'center',
                                            justifyContent: 'space-between'
                                        }}>
                                        <Typography gutterBottom variant="h6" component="div">
                                            {item.productTitle}
                                        </Typography>
                                        <Typography variant="subtitle1" component="p">
                                            {item.productPrice}
                                        </Typography>
                                    </Stack>

                                    <Typography variant="body2"
                                        sx={{ color: 'text.secondary' }}>
                                        {item.productDescription}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ justifyContent: 'space-between', alignItems: 'center' }} >
                                    <Button onClick={handleClickOpen}
                                        sx={{ textTransform: 'capitalize' }} size="large">
                                        <AddShoppingCartOutlinedIcon sx={{ mr: 1 }} fontSize="small" />
                                        Add To Cart
                                    </Button>

                                    <Rating name="read-only" value={item.productRating} precision={0.1} readOnly />

                                </CardActions>
                            </Card>
                        )

                    })}
                </Stack>




                <Dialog
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                    role="alertdialog"
                    sx={{ ".MuiPaper-root": { minWidth: { xs: '100%', md: 800 }, position: 'relative' } }}
                >
                    <IconButton
                        onClick={handleClose}
                        sx={{
                            position: 'absolute', right: 10, top: 0,
                            ":hover": { color: 'red', rotate: '180deg', transition: '0.3s' }
                        }}
                    >
                        <Close />
                    </IconButton>


                    <ProductDetails />


                </Dialog>


            </Container>
        );
    }


    if (isLoading) {
        return (
            <Typography variant="h6"> LOADING.............</Typography>
        )
    }

    if (error) {
        return (
            <Typography variant="h6">
                {" "}
                {
                    // @ts-ignore
                    error.message
                }
            </Typography>
        )
    }

}

export default Main;
